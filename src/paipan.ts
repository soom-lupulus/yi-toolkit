import {
  LunarHour,
  SolarTime,
  SolarDay,
  LunarDay,
  type EightChar,
  type SixtyCycle,
} from "tyme4ts";
import { computeBaziExtendedInfo } from "./bazi";
import { calculateDaYun } from "./bazi/fortune";
import type {
  BaziExtendedInfo,
  DaYunResult,
  BaZiResult,
  PaipanParams,
  PaipanResult,
} from "./types";

function createSolarTimeFromDateAndTime(date: Date, timeStr: string): SolarTime {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const [hourStr, minuteStr] = timeStr.split(":");
  const hour = hourStr ? parseInt(hourStr) : 0;
  const minute = minuteStr ? parseInt(minuteStr) : 0;

  return SolarTime.fromYmdHms(year, month, day, hour, minute, 0);
}

function createLunarHourFromLunar(
  lunarYear: number,
  lunarMonth: number,
  lunarDay: number,
  hour: number,
  minute = 0,
  second = 0,
): LunarHour {
  try {
    const lunarDayObj = LunarDay.fromYmd(lunarYear, lunarMonth, lunarDay);
    const solarDay = lunarDayObj.getSolarDay();
    const solarTime = SolarTime.fromYmdHms(
      solarDay.getYear(),
      solarDay.getMonth(),
      solarDay.getDay(),
      hour,
      minute,
      second,
    );
    return solarTime.getLunarHour();
  } catch (error) {
    console.error("创建农历时辰时出错:", error);
    try {
      const solarTime = SolarTime.fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second);
      return solarTime.getLunarHour();
    } catch (fallbackError) {
      console.error("后备方案也失败:", fallbackError);
      return LunarHour.fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second);
    }
  }
}

function getGanZhiString(sixtyCycle: SixtyCycle): string {
  return sixtyCycle.getName();
}

function extractBaZiInfo(eightChar: EightChar): BaZiResult {
  const year = eightChar.getYear();
  const month = eightChar.getMonth();
  const day = eightChar.getDay();
  const hour = eightChar.getHour();

  const zodiac = year.getEarthBranch().getName();
  const extended = computeBaziExtendedInfo(eightChar);

  return {
    pillars: {
      year: getGanZhiString(year),
      month: getGanZhiString(month),
      day: getGanZhiString(day),
      hour: getGanZhiString(hour),
    },
    baZiString: `${getGanZhiString(year)} ${getGanZhiString(month)} ${getGanZhiString(day)} ${getGanZhiString(hour)}`,
    heavenlyStems: {
      year: year.getHeavenStem().getName(),
      month: month.getHeavenStem().getName(),
      day: day.getHeavenStem().getName(),
      hour: hour.getHeavenStem().getName(),
    },
    earthlyBranches: {
      year: year.getEarthBranch().getName(),
      month: month.getEarthBranch().getName(),
      day: day.getEarthBranch().getName(),
      hour: hour.getEarthBranch().getName(),
    },
    tenGods: extended.tenGods,
    zodiac,
    lifePalace: extended.lifePalace,
    bodyPalace: extended.bodyPalace,
    extended,
  };
}

function combineDateAndTime(date: Date, timeStr: string): Date {
  const result = new Date(date);
  const [hourStr, minuteStr] = timeStr.split(":");
  const hour = hourStr ? parseInt(hourStr) : 0;
  const minute = minuteStr ? parseInt(minuteStr) : 0;

  result.setHours(hour, minute, 0, 0);
  return result;
}

/**
 * 八字排盘主函数，根据出生日期和时间计算八字及大运。
 *
 * @example
 * ```typescript
 * import { calculatePaipan } from "@yyh/yi-toolkit";
 *
 * const result = calculatePaipan({
 *   birthDate: new Date(1998, 10, 22),
 *   birthTime: "14:00",
 *   isLunarCalendar: false,
 *   gender: "male",
 *   name: "张三"
 * });
 * console.log(result.baZi.baZiString); // "戊寅 癸亥 癸酉 己未"
 * ```
 */
export function calculatePaipan(params: PaipanParams): PaipanResult {
  const { birthDate, birthTime, isLunarCalendar, gender, name } = params;

  let lunarHour: LunarHour;

  const [hourStr, minuteStr] = birthTime.split(":");
  const hour = hourStr ? parseInt(hourStr) : 0;
  const minute = minuteStr ? parseInt(minuteStr) : 0;

  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  if (isLunarCalendar) {
    lunarHour = createLunarHourFromLunar(year, month, day, hour, minute);
  } else {
    const solarTime = SolarTime.fromYmdHms(year, month, day, hour, minute, 0);
    lunarHour = solarTime.getLunarHour();
  }

  const eightChar = lunarHour.getEightChar();
  const baZi = extractBaZiInfo(eightChar);

  const solarTime = createSolarTimeFromDateAndTime(birthDate, birthTime);
  const daYun = calculateDaYun(solarTime, gender);

  const fullBirthDate = combineDateAndTime(birthDate, birthTime);

  return {
    basicInfo: {
      name,
      gender,
      birthDate: fullBirthDate,
      birthTime,
      isLunarCalendar,
    },
    baZi,
    daYun,
    calculatedAt: new Date(),
  };
}

/**
 * 简化版八字排盘函数，只返回八字字符串。
 *
 * @example
 * ```typescript
 * import { calculateBaZiSimple } from "@yyh/yi-toolkit";
 *
 * const baZi = calculateBaZiSimple(new Date(1998, 10, 22), "14:00", false);
 * console.log(baZi); // "戊寅 癸亥 癸酉 己未"
 * ```
 */
export function calculateBaZiSimple(
  birthDate: Date,
  birthTime = "00:00",
  isLunarCalendar = false,
): string {
  const result = calculatePaipan({
    birthDate,
    birthTime,
    isLunarCalendar,
    gender: "male",
  });
  return result.baZi.baZiString;
}

/**
 * 将时辰索引转换为时辰名称。
 *
 * @example
 * ```typescript
 * import { shiChenIndexToName } from "@yyh/yi-toolkit";
 *
 * shiChenIndexToName(0);  // "子时"
 * shiChenIndexToName(7);  // "未时"
 * shiChenIndexToName(11); // "亥时"
 * ```
 */
export function shiChenIndexToName(index: number): string {
  const names = [
    "子时", "丑时", "寅时", "卯时", "辰时", "巳时",
    "午时", "未时", "申时", "酉时", "戌时", "亥时",
  ];
  return names[index] ?? "未知";
}

/**
 * 获取时辰索引对应的时间范围。
 *
 * @example
 * ```typescript
 * import { shiChenIndexToTimeRange } from "@yyh/yi-toolkit";
 *
 * shiChenIndexToTimeRange(0);  // "23:00-01:00"
 * shiChenIndexToTimeRange(7);  // "13:00-15:00"
 * shiChenIndexToTimeRange(11); // "21:00-23:00"
 * ```
 */
export function shiChenIndexToTimeRange(index: number): string {
  const ranges = [
    "23:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00",
    "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00",
    "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00",
  ];
  return ranges[index] ?? "未知";
}

/**
 * 八字工具函数共享类型定义
 *
 * 与 tyme4ts 解耦，消费者无需导入 tyme4ts 即可使用这些类型。
 */

/** 四柱键名 */
export type PillarKey = "year" | "month" | "day" | "hour";

/** 四柱通用映射类型，T 为每柱存储的值类型 */
export type BaziPillars<T> = Record<PillarKey, T>;

/** 藏干信息：地支中所藏的一个天干及其类别 */
export interface HiddenStemInfo {
  /** 天干名称，如 "甲" */
  stem: string;
  /** 藏干类型：主气、中气、余气 */
  type: "main" | "middle" | "residual";
}

/**
 * 自坐信息：日干与日支各藏干之间的十神关系
 *
 * 自坐揭示了日柱的内在本质。例如日干为甲，日支为子（藏癸），
 * 甲对癸的关系为"正印"，则自坐正印，主其人内在有仁慈、好学的特质。
 */
export interface SelfSittingInfo {
  /** 日干与日支主气藏干的十神关系 */
  main: string;
  /** 日干与日支中气藏干的十神关系（无中气时为 null） */
  middle: string | null;
  /** 日干与日支余气藏干的十神关系（无余气时为 null） */
  residual: string | null;
}

/**
 * 起运详情
 */
export interface QiYunDetail {
  /** 起运年龄（岁） */
  startAge: number;
  /** 年数分量 */
  years: number;
  /** 月数分量 */
  months: number;
  /** 天数分量 */
  days: number;
  /** 时数分量 */
  hours: number;
  /** 起运方向："forward" 为顺排，"backward" 为逆排 */
  direction: "forward" | "backward";
  /** 起运公历年份 */
  startYear: number;
}

/**
 * 八字扩展信息：包含十神、藏干、纳音、空亡、星运、自坐、神煞、
 * 命宫、身宫、胎元、胎息等传统命理信息。
 */
export interface BaziExtendedInfo {
  /** 十神（主星），每柱一个 */
  tenGods: BaziPillars<string>;
  /** 藏干，每柱 1~3 个天干 */
  hiddenStems: BaziPillars<HiddenStemInfo[]>;
  /** 纳音，每柱一个 */
  naYin: BaziPillars<string>;
  /** 空亡（旬空），每柱 2 个地支名 */
  kongWang: BaziPillars<string[]>;
  /** 星运（十二长生），每柱一个 */
  terrain: BaziPillars<string>;
  /** 自坐（仅日柱有意义） */
  selfSitting: SelfSittingInfo;
  /** 神煞列表（由月柱与日柱推算） */
  shenSha: string[];
  /** 命宫干支 */
  lifePalace: string;
  /** 身宫干支 */
  bodyPalace: string;
  /** 胎元干支 */
  fetalOrigin: string;
  /** 胎息干支 */
  fetalBreath: string;
}

/** 五行计数结果 */
export interface FiveElementsCount {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
}

/** 大运结果 */
export interface DaYunResult {
  startAge: number;
  fortunes: FortuneInfo[];
}

/** 单个大运信息 */
export interface FortuneInfo {
  index: number;
  startAge: number;
  endAge: number;
  ganZhi: string;
  startYear: number;
  endYear: number;
}

/** 流年信息 */
export interface LiuNianInfo {
  year: number;
  age: number;
  ganZhi: string;
  fortuneGanZhi: string;
  activeDaYun?: string;
}

/** 运势时间线 */
export interface FortuneTimeline {
  startAge: number;
  startYear: number;
  direction: "forward" | "backward";
  daYun: FortuneInfo[];
  liuNian: LiuNianInfo[];
}

/**
 * 八字排盘结果接口
 */
export interface BaZiResult {
  /** 四柱：年柱、月柱、日柱、时柱 */
  pillars: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
  /** 八字字符串，如"甲子 乙丑 丙寅 丁卯" */
  baZiString: string;
  /** 天干 */
  heavenlyStems: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
  /** 地支 */
  earthlyBranches: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
  /** 十神（简化版） */
  tenGods?: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
  /** 生肖（基于年支） */
  zodiac: string;
  /** 命宫（简化） */
  lifePalace?: string;
  /** 身宫（简化） */
  bodyPalace?: string;
  /** 八字扩展信息 */
  extended?: BaziExtendedInfo;
}

/**
 * 排盘参数接口
 */
export interface PaipanParams {
  /** 出生日期（Date对象） */
  birthDate: Date;
  /** 出生时间（HH:MM格式，如"14:30"） */
  birthTime: string;
  /** 是否农历 */
  isLunarCalendar: boolean;
  /** 性别：male 或 female */
  gender: "male" | "female";
  /** 姓名（可选） */
  name?: string;
}

/**
 * 完整的排盘结果
 */
export interface PaipanResult {
  /** 基本信息 */
  basicInfo: {
    name?: string;
    gender: "male" | "female";
    birthDate: Date;
    birthTime: string;
    isLunarCalendar: boolean;
  };
  /** 八字结果 */
  baZi: BaZiResult;
  /** 大运结果 */
  daYun?: DaYunResult;
  /** 排盘时间 */
  calculatedAt: Date;
}

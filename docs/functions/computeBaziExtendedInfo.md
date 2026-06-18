[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / computeBaziExtendedInfo

# Function: computeBaziExtendedInfo()

> **computeBaziExtendedInfo**(`eightChar`): [`BaziExtendedInfo`](../interfaces/BaziExtendedInfo.md)

Defined in: bazi/index.ts:60

从八字对象一次性计算全部扩展信息。

聚合调用 getBaziTenStars / getBaziHiddenStems / getBaziNaYin /
getBaziKongWang / getBaziTerrain / getBaziSelfSitting / getBaziShenSha /
getLifePalace / getBodyPalace / getFetalOrigin / getFetalBreath，
返回一个包含所有扩展字段的 BaziExtendedInfo 对象。

## Parameters

### eightChar

`EightChar`

## Returns

[`BaziExtendedInfo`](../interfaces/BaziExtendedInfo.md)

## Example

```typescript
import { calculatePaipan } from "@yyh/yi-toolkit";

const result = calculatePaipan({
  birthDate: new Date(1990, 5, 15),
  birthTime: "14:30",
  isLunarCalendar: false,
  gender: "male",
});

// result.baZi.extended 包含全部扩展信息
const ext = result.baZi.extended!;
console.log(ext.tenGods);      // { year: "劫财", month: "伤官", day: "日主", hour: "偏财" }
console.log(ext.naYin);        // { year: "路旁土", month: "杨柳木", day: "钗钏金", hour: "沙中金" }
console.log(ext.kongWang);     // { year: ["戌", "亥"], month: ["申", "酉"], ... }
console.log(ext.terrain);      // { year: "沐浴", month: "胎", day: "沐浴", hour: "养" }
console.log(ext.selfSitting);  // { main: "伤官", middle: "正财", residual: null }
console.log(ext.shenSha);      // ["月德合", "天恩", "五富", ...]
console.log(ext.lifePalace);   // "庚辰"
console.log(ext.bodyPalace);   // "戊寅"
console.log(ext.fetalOrigin);  // "癸酉"
console.log(ext.fetalBreath);  // "丙寅"
```

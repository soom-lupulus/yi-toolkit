[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getBaziHiddenStems

# Function: getBaziHiddenStems()

> **getBaziHiddenStems**(`eightChar`): [`BaziPillars`](../type-aliases/BaziPillars.md)\<[`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]\>

Defined in: bazi/pillars.ts:77

获取八字四柱全部地支的藏干。

## Parameters

### eightChar

`EightChar`

## Returns

[`BaziPillars`](../type-aliases/BaziPillars.md)\<[`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]\>

## Example

```typescript
import { calculatePaipan, getBaziHiddenStems } from "@yyh/yi-toolkit";

const result = calculatePaipan({
  birthDate: new Date(1990, 5, 15),
  birthTime: "14:30",
  isLunarCalendar: false,
  gender: "male",
});
// 需要通过 EightChar 对象调用，此处仅展示返回结构
// { year: [...], month: [...], day: [...], hour: [...] }
```

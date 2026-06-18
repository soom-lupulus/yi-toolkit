[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getBaziTenStars

# Function: getBaziTenStars()

> **getBaziTenStars**(`eightChar`): [`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`\>

Defined in: bazi/relationships.ts:65

获取八字四柱每柱天干对日主的十神关系。
日柱自身返回 "日主"。

## Parameters

### eightChar

`EightChar`

## Returns

[`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`\>

## Example

```typescript
import { getTenStarByName } from "@yyh/yi-toolkit";

// 返回结构示例
// { year: "劫财", month: "伤官", day: "日主", hour: "偏财" }
```

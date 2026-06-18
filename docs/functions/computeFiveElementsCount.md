[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / computeFiveElementsCount

# Function: computeFiveElementsCount()

> **computeFiveElementsCount**(`pillars`): [`FiveElementsCount`](../interfaces/FiveElementsCount.md)

Defined in: five-elements.ts:56

从四柱干支计算五行计数。
每个柱包含一个天干和一个地支，各自对应一个五行属性。

## Parameters

### pillars

#### day

`string`

#### hour

`string`

#### month

`string`

#### year

`string`

## Returns

[`FiveElementsCount`](../interfaces/FiveElementsCount.md)

## Example

```typescript
import { computeFiveElementsCount } from "@yyh/yi-toolkit";

computeFiveElementsCount({
  year: "庚午",
  month: "壬午",
  day: "辛亥",
  hour: "乙未",
});
// { wood: 1, fire: 2, earth: 1, metal: 2, water: 2 }

computeFiveElementsCount({
  year: "甲子",
  month: "丙寅",
  day: "戊辰",
  hour: "庚申",
});
// { wood: 2, fire: 1, earth: 2, metal: 2, water: 1 }
```

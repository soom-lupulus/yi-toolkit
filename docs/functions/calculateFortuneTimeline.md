[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / calculateFortuneTimeline

# Function: calculateFortuneTimeline()

> **calculateFortuneTimeline**(`params`): [`FortuneTimeline`](../interfaces/FortuneTimeline.md) \| `undefined`

Defined in: bazi/fortune.ts:135

计算运势时间线（大运 + 流年）。

## Parameters

### params

#### birthTime

`Date`

#### endYear?

`number`

#### gender

`"male"` \| `"female"`

#### useUTC?

`boolean`

## Returns

[`FortuneTimeline`](../interfaces/FortuneTimeline.md) \| `undefined`

## Example

```typescript
import { calculateFortuneTimeline } from "@yyh/yi-toolkit";

const timeline = calculateFortuneTimeline({
  birthTime: new Date(1990, 5, 15, 14, 30),
  gender: "male",
  endYear: 2030,
});
// {
//   startAge: 1,
//   startYear: 1990,
//   direction: "forward",
//   daYun: [...],
//   liuNian: [
//     { year: 1990, age: 0, ganZhi: "庚午", fortuneGanZhi: "癸未", activeDaYun: "癸未" },
//     ...
//   ]
// }
```

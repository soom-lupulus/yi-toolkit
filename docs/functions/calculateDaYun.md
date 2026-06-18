[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / calculateDaYun

# Function: calculateDaYun()

> **calculateDaYun**(`birthTime`, `gender`): [`DaYunResult`](../interfaces/DaYunResult.md) \| `undefined`

Defined in: bazi/fortune.ts:67

计算大运（十年一个周期）。

## Parameters

### birthTime

`SolarTime`

### gender

`"male"` \| `"female"`

## Returns

[`DaYunResult`](../interfaces/DaYunResult.md) \| `undefined`

## Example

```typescript
import { SolarTime } from "tyme4ts";
import { calculateDaYun } from "@yyh/yi-toolkit";

const solarTime = SolarTime.fromYmdHms(1990, 6, 15, 14, 30, 0);
const daYun = calculateDaYun(solarTime, "male");
// {
//   startAge: 1,
//   fortunes: [
//     { index: 0, startAge: 8, endAge: 17, ganZhi: "癸未", startYear: 1997, endYear: 2006 },
//     { index: 1, startAge: 18, endAge: 27, ganZhi: "甲申", startYear: 2007, endYear: 2016 },
//     ...
//   ]
// }
```

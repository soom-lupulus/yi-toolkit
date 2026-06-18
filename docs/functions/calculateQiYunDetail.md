[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / calculateQiYunDetail

# Function: calculateQiYunDetail()

> **calculateQiYunDetail**(`birthTime`, `gender`): [`QiYunDetail`](../interfaces/QiYunDetail.md)

Defined in: bazi/fortune.ts:29

计算详细的起运信息（含年/月/日/时分量和方向）。

起运（交运）指人从出生到开始行大运的时间间隔。
- 阳年男/阴年女 → 顺排（forward），从出生日到下一个节气
- 阴年男/阳年女 → 逆排（backward），从出生日到上一个节气

## Parameters

### birthTime

`SolarTime`

### gender

`"male"` \| `"female"`

## Returns

[`QiYunDetail`](../interfaces/QiYunDetail.md)

## Example

```typescript
import { SolarTime } from "tyme4ts";
import { calculateQiYunDetail } from "@yyh/yi-toolkit";

const solarTime = SolarTime.fromYmdHms(1990, 6, 15, 14, 30, 0);
const detail = calculateQiYunDetail(solarTime, "male");
// { startAge: 4, years: 4, months: 2, days: 8, hours: 0, direction: "forward", startYear: 1994 }
```

[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / calculatePaipan

# Function: calculatePaipan()

> **calculatePaipan**(`params`): [`PaipanResult`](../interfaces/PaipanResult.md)

Defined in: paipan.ts:131

八字排盘主函数，根据出生日期和时间计算八字及大运。

## Parameters

### params

[`PaipanParams`](../interfaces/PaipanParams.md)

## Returns

[`PaipanResult`](../interfaces/PaipanResult.md)

## Example

```typescript
import { calculatePaipan } from "@yyh/yi-toolkit";

const result = calculatePaipan({
  birthDate: new Date(1998, 10, 22),
  birthTime: "14:00",
  isLunarCalendar: false,
  gender: "male",
  name: "张三"
});
console.log(result.baZi.baZiString); // "戊寅 癸亥 癸酉 己未"
```

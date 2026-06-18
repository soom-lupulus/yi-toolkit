[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / calculateBaZiSimple

# Function: calculateBaZiSimple()

> **calculateBaZiSimple**(`birthDate`, `birthTime?`, `isLunarCalendar?`): `string`

Defined in: paipan.ts:184

简化版八字排盘函数，只返回八字字符串。

## Parameters

### birthDate

`Date`

### birthTime?

`string` = `"00:00"`

### isLunarCalendar?

`boolean` = `false`

## Returns

`string`

## Example

```typescript
import { calculateBaZiSimple } from "@yyh/yi-toolkit";

const baZi = calculateBaZiSimple(new Date(1998, 10, 22), "14:00", false);
console.log(baZi); // "戊寅 癸亥 癸酉 己未"
```

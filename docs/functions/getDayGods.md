[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getDayGods

# Function: getDayGods()

> **getDayGods**(`monthPillar`, `dayPillar`): `string`[]

Defined in: bazi/shensha.ts:15

获取基于月柱和日柱的神煞（神杀/吉凶神）。
神煞是八字中的吉凶标志，由月支与日干支的组合推算。

## Parameters

### monthPillar

`SixtyCycle`

### dayPillar

`SixtyCycle`

## Returns

`string`[]

## Example

```typescript
import { getDayGodsByName } from "@yyh/yi-toolkit";

getDayGodsByName("癸亥", "癸酉");
// ["月德合", "天恩", "五富", "福生", "劫煞", "小耗", "重日", "朱雀"]
```

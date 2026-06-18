[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getDayGodsByName

# Function: getDayGodsByName()

> **getDayGodsByName**(`monthPillarName`, `dayPillarName`): `string`[]

Defined in: bazi/shensha.ts:30

根据干支名称获取神煞列表。

## Parameters

### monthPillarName

`string`

### dayPillarName

`string`

## Returns

`string`[]

## Example

```typescript
import { getDayGodsByName } from "@yyh/yi-toolkit";

getDayGodsByName("壬午", "辛亥");
// ["天德", "月德", "天医", ...]
```

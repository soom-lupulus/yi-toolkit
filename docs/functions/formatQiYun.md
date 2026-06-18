[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / formatQiYun

# Function: formatQiYun()

> **formatQiYun**(`detail`): `string`

Defined in: bazi/fortune.ts:223

将起运详情格式化为中文可读字符串。

## Parameters

### detail

[`QiYunDetail`](../interfaces/QiYunDetail.md)

## Returns

`string`

## Example

```typescript
import { formatQiYun } from "@yyh/yi-toolkit";

formatQiYun({ startAge: 5.2, years: 5, months: 2, days: 8, hours: 0, direction: "forward", startYear: 1995 });
// "出生后5年2个月8天起运"

formatQiYun({ startAge: 0.5, years: 0, months: 0, days: 15, hours: 6, direction: "backward", startYear: 1990 });
// "出生后15天6时起运"
```

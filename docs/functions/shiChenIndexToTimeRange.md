[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / shiChenIndexToTimeRange

# Function: shiChenIndexToTimeRange()

> **shiChenIndexToTimeRange**(`index`): `string`

Defined in: paipan.ts:230

获取时辰索引对应的时间范围。

## Parameters

### index

`number`

## Returns

`string`

## Example

```typescript
import { shiChenIndexToTimeRange } from "@yyh/yi-toolkit";

shiChenIndexToTimeRange(0);  // "23:00-01:00"
shiChenIndexToTimeRange(7);  // "13:00-15:00"
shiChenIndexToTimeRange(11); // "21:00-23:00"
```

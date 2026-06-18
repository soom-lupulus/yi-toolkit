[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / shiChenIndexToName

# Function: shiChenIndexToName()

> **shiChenIndexToName**(`index`): `string`

Defined in: paipan.ts:210

将时辰索引转换为时辰名称。

## Parameters

### index

`number`

## Returns

`string`

## Example

```typescript
import { shiChenIndexToName } from "@yyh/yi-toolkit";

shiChenIndexToName(0);  // "子时"
shiChenIndexToName(7);  // "未时"
shiChenIndexToName(11); // "亥时"
```

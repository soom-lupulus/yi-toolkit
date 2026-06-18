[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getTerrainByName

# Function: getTerrainByName()

> **getTerrainByName**(`stemName`, `branchName`): `string`

Defined in: bazi/relationships.ts:119

根据天干和地支名称获取星运状态。

## Parameters

### stemName

`string`

### branchName

`string`

## Returns

`string`

## Example

```typescript
import { getTerrainByName } from "@yyh/yi-toolkit";

getTerrainByName("甲", "寅"); // "临官"
getTerrainByName("甲", "卯"); // "帝旺"
getTerrainByName("甲", "辰"); // "衰"
```

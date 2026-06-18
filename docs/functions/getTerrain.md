[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getTerrain

# Function: getTerrain()

> **getTerrain**(`stem`, `branch`): `string`

Defined in: bazi/relationships.ts:88

获取天干在地支位置的十二长生（星运）状态。
十二长生描述天干在不同地支位置的旺衰状态。

## Parameters

### stem

`HeavenStem`

### branch

`EarthBranch`

## Returns

`string`

## Example

```typescript
import { getTerrainByName } from "@yyh/yi-toolkit";

getTerrainByName("甲", "卯"); // "帝旺"
getTerrainByName("甲", "子"); // "沐浴"
getTerrainByName("甲", "午"); // "死"
```

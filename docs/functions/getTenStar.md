[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getTenStar

# Function: getTenStar()

> **getTenStar**(`dayMaster`, `targetStem`): `string`

Defined in: bazi/relationships.ts:23

获取日干对目标天干的十神关系。
十神描述天干之间基于阴阳五行生克的关系，是八字命理的核心概念。

## Parameters

### dayMaster

`HeavenStem`

### targetStem

`HeavenStem`

## Returns

`string`

## Example

```typescript
import { getTenStarByName } from "@yyh/yi-toolkit";

getTenStarByName("甲", "辛"); // "正官"（辛金克甲木，阴阳不同）
getTenStarByName("甲", "庚"); // "七杀"（庚金克甲木，阴阳相同）
getTenStarByName("甲", "丙"); // "食神"（甲木生丙火，阴阳相同）
```

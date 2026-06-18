[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getTenStarByName

# Function: getTenStarByName()

> **getTenStarByName**(`dayMasterName`, `targetName`): `string`

Defined in: bazi/relationships.ts:46

根据天干名称（中文字符串）获取十神关系。

## Parameters

### dayMasterName

`string`

### targetName

`string`

## Returns

`string`

## Example

```typescript
import { getTenStarByName } from "@yyh/yi-toolkit";

getTenStarByName("甲", "甲"); // "比肩"
getTenStarByName("甲", "乙"); // "劫财"
getTenStarByName("甲", "丙"); // "食神"
getTenStarByName("甲", "丁"); // "伤官"
getTenStarByName("甲", "戊"); // "偏财"
getTenStarByName("甲", "己"); // "正财"
getTenStarByName("甲", "庚"); // "七杀"
getTenStarByName("甲", "辛"); // "正官"
getTenStarByName("甲", "壬"); // "偏印"
getTenStarByName("甲", "癸"); // "正印"
```

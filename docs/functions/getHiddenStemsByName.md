[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getHiddenStemsByName

# Function: getHiddenStemsByName()

> **getHiddenStemsByName**(`branchName`): [`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]

Defined in: bazi/pillars.ts:56

根据地支名称（中文字符串）获取藏干。

## Parameters

### branchName

`string`

## Returns

[`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]

## Example

```typescript
import { getHiddenStemsByName } from "@yyh/yi-toolkit";

getHiddenStemsByName("寅");
// [{ stem: "甲", type: "main" }, { stem: "丙", type: "middle" }, { stem: "戊", type: "residual" }]

getHiddenStemsByName("卯");
// [{ stem: "乙", type: "main" }]
```

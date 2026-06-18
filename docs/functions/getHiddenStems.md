[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getHiddenStems

# Function: getHiddenStems()

> **getHiddenStems**(`branch`): [`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]

Defined in: bazi/pillars.ts:35

获取一个地支所藏的全部天干（藏干）。
每个地支藏 1~3 个天干，分别为主气、中气、余气。

## Parameters

### branch

`EarthBranch`

## Returns

[`HiddenStemInfo`](../interfaces/HiddenStemInfo.md)[]

## Example

```typescript
import { getHiddenStemsByName } from "@yyh/yi-toolkit";

getHiddenStemsByName("寅");
// [{ stem: "甲", type: "main" }, { stem: "丙", type: "middle" }, { stem: "戊", type: "residual" }]

getHiddenStemsByName("子");
// [{ stem: "癸", type: "main" }]
```

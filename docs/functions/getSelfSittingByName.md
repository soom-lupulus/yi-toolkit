[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getSelfSittingByName

# Function: getSelfSittingByName()

> **getSelfSittingByName**(`dayStemName`, `dayBranchName`): [`SelfSittingInfo`](../interfaces/SelfSittingInfo.md)

Defined in: bazi/relationships.ts:186

根据天干和地支名称获取自坐信息。

## Parameters

### dayStemName

`string`

### dayBranchName

`string`

## Returns

[`SelfSittingInfo`](../interfaces/SelfSittingInfo.md)

## Example

```typescript
import { getSelfSittingByName } from "@yyh/yi-toolkit";

getSelfSittingByName("甲", "寅");
// { main: "比肩", middle: "食神", residual: "偏财" }
```

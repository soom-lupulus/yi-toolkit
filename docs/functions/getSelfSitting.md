[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getSelfSitting

# Function: getSelfSitting()

> **getSelfSitting**(`dayStem`, `dayBranch`): [`SelfSittingInfo`](../interfaces/SelfSittingInfo.md)

Defined in: bazi/relationships.ts:161

获取日干在日支上的自坐信息。
自坐指日干（日主）坐在日支各藏干之上的十神关系。

## Parameters

### dayStem

`HeavenStem`

### dayBranch

`EarthBranch`

## Returns

[`SelfSittingInfo`](../interfaces/SelfSittingInfo.md)

## Example

```typescript
import { getSelfSittingByName } from "@yyh/yi-toolkit";

getSelfSittingByName("甲", "寅");
// { main: "比肩", middle: "食神", residual: "偏财" }

getSelfSittingByName("甲", "子");
// { main: "正印", middle: null, residual: null }
```

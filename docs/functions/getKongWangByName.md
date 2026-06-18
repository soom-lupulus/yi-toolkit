[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getKongWangByName

# Function: getKongWangByName()

> **getKongWangByName**(`pillarName`): `string`[]

Defined in: bazi/pillars.ts:165

根据干支名称获取空亡地支。

## Parameters

### pillarName

`string`

## Returns

`string`[]

## Example

```typescript
import { getKongWangByName } from "@yyh/yi-toolkit";

getKongWangByName("甲子"); // ["戌", "亥"]
getKongWangByName("癸酉"); // ["戌", "亥"]
```

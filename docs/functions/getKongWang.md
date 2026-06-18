[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getKongWang

# Function: getKongWang()

> **getKongWang**(`pillar`): `string`[]

Defined in: bazi/pillars.ts:150

获取一个干支柱的空亡（旬空）地支。
六十甲子每 10 个为一旬，每旬缺少 2 个地支，即为该旬所有干支的空亡。

## Parameters

### pillar

`SixtyCycle`

## Returns

`string`[]

## Example

```typescript
import { getKongWangByName } from "@yyh/yi-toolkit";

getKongWangByName("甲子"); // ["戌", "亥"]
getKongWangByName("甲戌"); // ["申", "酉"]
```

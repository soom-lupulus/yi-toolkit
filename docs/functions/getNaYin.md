[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / getNaYin

# Function: getNaYin()

> **getNaYin**(`pillar`): `string`

Defined in: bazi/pillars.ts:99

获取一个干支（六十甲子）的纳音名称。
纳音是六十甲子与五行的音律对应，每两组干支共享一个纳音。

## Parameters

### pillar

`SixtyCycle`

## Returns

`string`

## Example

```typescript
import { getNaYinByName } from "@yyh/yi-toolkit";

getNaYinByName("甲子"); // "海中金"
getNaYinByName("乙丑"); // "海中金"
getNaYinByName("丙寅"); // "炉中火"
```

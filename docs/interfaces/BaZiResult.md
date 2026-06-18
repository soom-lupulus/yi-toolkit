[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / BaZiResult

# Interface: BaZiResult

Defined in: types.ts:131

八字排盘结果接口

## Properties

### baZiString

> **baZiString**: `string`

Defined in: types.ts:140

八字字符串，如"甲子 乙丑 丙寅 丁卯"

***

### bodyPalace?

> `optional` **bodyPalace?**: `string`

Defined in: types.ts:167

身宫（简化）

***

### earthlyBranches

> **earthlyBranches**: `object`

Defined in: types.ts:149

地支

#### day

> **day**: `string`

#### hour

> **hour**: `string`

#### month

> **month**: `string`

#### year

> **year**: `string`

***

### extended?

> `optional` **extended?**: [`BaziExtendedInfo`](BaziExtendedInfo.md)

Defined in: types.ts:169

八字扩展信息

***

### heavenlyStems

> **heavenlyStems**: `object`

Defined in: types.ts:142

天干

#### day

> **day**: `string`

#### hour

> **hour**: `string`

#### month

> **month**: `string`

#### year

> **year**: `string`

***

### lifePalace?

> `optional` **lifePalace?**: `string`

Defined in: types.ts:165

命宫（简化）

***

### pillars

> **pillars**: `object`

Defined in: types.ts:133

四柱：年柱、月柱、日柱、时柱

#### day

> **day**: `string`

#### hour

> **hour**: `string`

#### month

> **month**: `string`

#### year

> **year**: `string`

***

### tenGods?

> `optional` **tenGods?**: `object`

Defined in: types.ts:156

十神（简化版）

#### day

> **day**: `string`

#### hour

> **hour**: `string`

#### month

> **month**: `string`

#### year

> **year**: `string`

***

### zodiac

> **zodiac**: `string`

Defined in: types.ts:163

生肖（基于年支）

[**@yyh/yi-toolkit**](../README.md)

***

[@yyh/yi-toolkit](../README.md) / BaziExtendedInfo

# Interface: BaziExtendedInfo

Defined in: types.ts:60

八字扩展信息：包含十神、藏干、纳音、空亡、星运、自坐、神煞、
命宫、身宫、胎元、胎息等传统命理信息。

## Properties

### bodyPalace

> **bodyPalace**: `string`

Defined in: types.ts:78

身宫干支

***

### fetalBreath

> **fetalBreath**: `string`

Defined in: types.ts:82

胎息干支

***

### fetalOrigin

> **fetalOrigin**: `string`

Defined in: types.ts:80

胎元干支

***

### hiddenStems

> **hiddenStems**: [`BaziPillars`](../type-aliases/BaziPillars.md)\<[`HiddenStemInfo`](HiddenStemInfo.md)[]\>

Defined in: types.ts:64

藏干，每柱 1~3 个天干

***

### kongWang

> **kongWang**: [`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`[]\>

Defined in: types.ts:68

空亡（旬空），每柱 2 个地支名

***

### lifePalace

> **lifePalace**: `string`

Defined in: types.ts:76

命宫干支

***

### naYin

> **naYin**: [`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`\>

Defined in: types.ts:66

纳音，每柱一个

***

### selfSitting

> **selfSitting**: [`SelfSittingInfo`](SelfSittingInfo.md)

Defined in: types.ts:72

自坐（仅日柱有意义）

***

### shenSha

> **shenSha**: `string`[]

Defined in: types.ts:74

神煞列表（由月柱与日柱推算）

***

### tenGods

> **tenGods**: [`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`\>

Defined in: types.ts:62

十神（主星），每柱一个

***

### terrain

> **terrain**: [`BaziPillars`](../type-aliases/BaziPillars.md)\<`string`\>

Defined in: types.ts:70

星运（十二长生），每柱一个

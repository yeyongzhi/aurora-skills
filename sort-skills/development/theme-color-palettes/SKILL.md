---
name: theme-color-palettes
description: 为应用颜色配置、主题色切换、外观设置和配色选择器提供固定颜色预设及明暗适配规则。用户涉及主题色、系统换肤、颜色配置、莫兰迪色、二十四节气配色或 theme color/palette 时使用；不主动改造无关页面或替换用户指定的品牌色。
metadata:
  platform: all
  tags:
    - theme
    - color-palettes
    - appearance
    - design-tokens
  version: 0.2.0
---

# 主题颜色预设

开发或调整颜色配置、主题切换及外观设置时，使用本技能的颜色预设。与技术栈无关；用户明确指定的颜色、品牌规范及已有项目约定优先。

## 应用规则

1. 先检查现有主题状态、设计令牌及设置存储方式。只修改当前任务涉及的颜色模块，不因加载本技能替换无关颜色或增加设置页面。
2. 读取 [assets/palettes.json](assets/palettes.json) 获取稳定的颜色 ID、名称、基准 HEX 和同色底上的文字色。新增通用主题色选择器时优先提供经典、莫兰迪、节气和图片参考四组预设；需要更细的颜色分类时再提供下方色相扩展组，避免一次展示全部选项；只要求某一色系时仅使用该组。现有选项范围由用户要求决定。
3. 基准 HEX 必须与下表及 JSON 一致，不能凭色名另取近似颜色。未指定默认色的新模块使用经典蓝 `#3B82F6`；已有默认值保持不变。图片参考中的命名不能被宣传为品牌官方色值。
4. 色系使用分组标题，颜色项显示色块与名称；同名颜色通过稳定 ID 区分。选中态使用边框或状态样式，同时提供可访问选中状态，不仅依赖色相差异。沿用项目组件库，不自行仿制已有控件。
5. 基准色映射到主题主色、焦点环、选中态等语义令牌；不将所有页面背景与文字直接替换为主色，也不改变错误、警告、成功等状态语义。读取与校验颜色 ID 后再映射，不把任意存储字符串直接拼成样式。
6. 亮色和暗色模式共用颜色 ID，分别生成必要的悬停、浅底、边框等派生令牌。保持基准色不变；确需满足对比度时可调整具体 UI 令牌的明度，明确其为派生色。不要把浅色系预设强行用作白底小字。
7. 用户要求保存设置时，沿用项目既有存储（例如 localStorage），保存稳定 ID，而非只保存中文名；读取无效 ID 时回退到有效默认值。只有预设定义的任务不额外实现存储。
8. 验证选中项、刷新恢复（若涉及存储）、明暗模式及文字/边界对比度。普通文字至少 4.5:1；大字号文字按 WCAG 定义至少 3:1；识别交互所必需的非文本视觉信息与相邻颜色至少 3:1。不可仅凭肉眼判断。

`onColor` 是对该不透明基准色计算后，在纯黑与纯白中选择对比度更高的文字色，适用于小字；不自动适用于透明、渐变、叠加或派生背景。下表“同色底文字”指在色块/主色按钮内部的文字，不是页面默认文字。

## 颜色清单

经典七色中的“靛”为 indigo，顺序为红、橙、黄、绿、蓝、靛、紫。莫兰迪与节气系列是本仓库设计预设；节气不绑定自动换肤日期，也不将节气名称视为具有唯一官方 HEX 的传统色标准。

### 经典七色

本仓库 UI 预设，不宣称为光谱或统一行业标准。

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 红 | `#EF4444` | `#000000` | `classic-red` |
| 橙 | `#F97316` | `#000000` | `classic-orange` |
| 黄 | `#EAB308` | `#000000` | `classic-yellow` |
| 绿 | `#22C55E` | `#000000` | `classic-green` |
| 蓝 | `#3B82F6` | `#000000` | `classic-blue` |
| 靛 | `#6366F1` | `#000000` | `classic-indigo` |
| 紫 | `#8B5CF6` | `#000000` | `classic-violet` |

### 莫兰迪色系

本仓库设计的低饱和灰调配色，不是画家作品取样或官方标准。

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 灰玫瑰 | `#B58B8D` | `#000000` | `morandi-dusty-rose` |
| 藕荷灰 | `#C4A3A6` | `#000000` | `morandi-rose-beige` |
| 陶土 | `#B58A78` | `#000000` | `morandi-clay` |
| 燕麦 | `#C9BAA5` | `#000000` | `morandi-oat` |
| 沙米 | `#D5C9B5` | `#000000` | `morandi-sand` |
| 鼠尾草 | `#A3AD9B` | `#000000` | `morandi-sage` |
| 灰橄榄 | `#92977E` | `#000000` | `morandi-olive` |
| 桉叶灰绿 | `#8FA89B` | `#000000` | `morandi-eucalyptus` |
| 雾霾蓝 | `#8FA3B0` | `#000000` | `morandi-mist-blue` |
| 烟灰蓝 | `#7C8E9B` | `#000000` | `morandi-slate-blue` |
| 灰薰衣草 | `#A49BB0` | `#000000` | `morandi-lavender` |
| 暖岩灰 | `#A6A09A` | `#000000` | `morandi-warm-gray` |

### 中国传统二十四节气色系

按节气物候意象原创配色；节气为传统文化名称，色名与 HEX 对应关系为本仓库设计，不是国家标准或历史定值。

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 立春·柳芽 | `#B7C68B` | `#000000` | `solar-terms-lichun` |
| 雨水·烟雨 | `#A8BFBC` | `#000000` | `solar-terms-yushui` |
| 惊蛰·初雷 | `#8FAD91` | `#000000` | `solar-terms-jingzhe` |
| 春分·桃夭 | `#E8B4B8` | `#000000` | `solar-terms-chunfen` |
| 清明·新柳 | `#8FAF78` | `#000000` | `solar-terms-qingming` |
| 谷雨·茶青 | `#6F8F72` | `#000000` | `solar-terms-guyu` |
| 立夏·槐绿 | `#6E9B83` | `#000000` | `solar-terms-lixia` |
| 小满·麦青 | `#A8B878` | `#000000` | `solar-terms-xiaoman` |
| 芒种·麦芒 | `#C7B36B` | `#000000` | `solar-terms-mangzhong` |
| 夏至·荷粉 | `#D995A3` | `#000000` | `solar-terms-xiazhi` |
| 小暑·竹影 | `#5C8F78` | `#000000` | `solar-terms-xiaoshu` |
| 大暑·榴火 | `#C65B4B` | `#000000` | `solar-terms-dashu` |
| 立秋·初金 | `#C4A35A` | `#000000` | `solar-terms-liqiu` |
| 处暑·秋禾 | `#B59B72` | `#000000` | `solar-terms-chushu` |
| 白露·露白 | `#D7E0D9` | `#000000` | `solar-terms-bailu` |
| 秋分·桂黄 | `#D6AE55` | `#000000` | `solar-terms-qiufen` |
| 寒露·远黛 | `#718B91` | `#000000` | `solar-terms-hanlu` |
| 霜降·枫丹 | `#B65B4A` | `#000000` | `solar-terms-shuangjiang` |
| 立冬·松墨 | `#45645B` | `#FFFFFF` | `solar-terms-lidong` |
| 小雪·薄霜 | `#DCE5E8` | `#000000` | `solar-terms-xiaoxue` |
| 大雪·雪青 | `#C8D3DF` | `#000000` | `solar-terms-daxue` |
| 冬至·玄青 | `#344A5E` | `#FFFFFF` | `solar-terms-dongzhi` |
| 小寒·冰蓝 | `#A9C7D6` | `#000000` | `solar-terms-xiaohan` |
| 大寒·藏蓝 | `#283F57` | `#FFFFFF` | `solar-terms-dahan` |

### 经典名色

名称和 HEX 均按用户提供的图片标注录入；不代表品牌官方标准、颜料标准或任何品牌授权。

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 克莱因蓝 | `#012EA7` | `#FFFFFF` | `reference-signature-klein-blue` |
| 勃艮第红 | `#900021` | `#FFFFFF` | `reference-signature-burgundy-red` |
| 蒂芙尼蓝 | `#7CC9BF` | `#000000` | `reference-signature-tiffany-blue` |
| 爱马仕橙 | `#F37021` | `#000000` | `reference-signature-hermes-orange` |
| 普鲁士蓝 | `#043253` | `#FFFFFF` | `reference-signature-prussian-blue` |

## 按颜色类型扩展

以下补充 11 个分类，每类 6 色，共 66 色。红色系的 6 项、橙色系前 5 项及亮黄 `#FFD60A` 沿用本次参考图的标注，其余为补充的 UI 配色预设。

同名颜色在不同参考图中可能有不同数值：本次“酒红／勃艮第红”为 `#722F37`，上一组图片参考“勃艮第红”为 `#900021`。保留两项及各自稳定 ID，按所选色系读取，不用名称合并或覆盖。色相分组允许视觉邻近色，不是严格的光谱分类。

### 红色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 正红／大红 | `#FF0000` | `#000000` | `hue-red-scarlet` |
| 酒红／勃艮第红 | `#722F37` | `#FFFFFF` | `hue-red-wine` |
| 砖红 | `#B22222` | `#FFFFFF` | `hue-red-brick` |
| 豆沙红 | `#D48A8A` | `#000000` | `hue-red-rose-bean` |
| 珊瑚红 | `#FF7F50` | `#000000` | `hue-red-coral` |
| 玫红 | `#FF0080` | `#000000` | `hue-red-cerise` |

### 橙色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 纯橙 | `#FF7A00` | `#000000` | `hue-orange-pure` |
| 橘橙 | `#FF9500` | `#000000` | `hue-orange-tangerine` |
| 暖橙 | `#FFA048` | `#000000` | `hue-orange-warm` |
| 杏色 | `#F7D9C4` | `#000000` | `hue-orange-apricot` |
| 南瓜橙 | `#E67E22` | `#000000` | `hue-orange-pumpkin` |
| 焦橙 | `#CC5500` | `#000000` | `hue-orange-burnt` |

### 黄色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 亮黄 | `#FFD60A` | `#000000` | `hue-yellow-bright` |
| 柠檬黄 | `#FFF44F` | `#000000` | `hue-yellow-lemon` |
| 金黄 | `#FFD700` | `#000000` | `hue-yellow-gold` |
| 奶油黄 | `#FFF2CC` | `#000000` | `hue-yellow-cream` |
| 芥末黄 | `#C9A227` | `#000000` | `hue-yellow-mustard` |
| 赭黄 | `#C99700` | `#000000` | `hue-yellow-ochre` |

### 绿色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 草绿 | `#7CBA42` | `#000000` | `hue-green-grass` |
| 薄荷绿 | `#98D8B0` | `#000000` | `hue-green-mint` |
| 翡翠绿 | `#2E8B57` | `#000000` | `hue-green-emerald` |
| 森林绿 | `#228B22` | `#000000` | `hue-green-forest` |
| 橄榄绿 | `#808000` | `#000000` | `hue-green-olive` |
| 松绿 | `#2F5D50` | `#FFFFFF` | `hue-green-pine` |

### 青色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 青色 | `#00BFC1` | `#000000` | `hue-cyan-pure` |
| 绿松石青 | `#40E0D0` | `#000000` | `hue-cyan-turquoise` |
| 水鸭青 | `#008080` | `#FFFFFF` | `hue-cyan-teal` |
| 湖青 | `#4BA8A9` | `#000000` | `hue-cyan-lake` |
| 冰青 | `#B9E5E8` | `#000000` | `hue-cyan-ice` |
| 孔雀青 | `#007D82` | `#FFFFFF` | `hue-cyan-peacock` |

### 蓝色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 天空蓝 | `#87CEEB` | `#000000` | `hue-blue-sky` |
| 蔚蓝 | `#007FFF` | `#000000` | `hue-blue-azure` |
| 宝蓝 | `#4169E1` | `#FFFFFF` | `hue-blue-royal` |
| 海军蓝 | `#000080` | `#FFFFFF` | `hue-blue-navy` |
| 钢蓝 | `#4682B4` | `#000000` | `hue-blue-steel` |
| 雾蓝 | `#A6C8DF` | `#000000` | `hue-blue-mist` |

### 靛色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 经典靛 | `#4B0082` | `#FFFFFF` | `hue-indigo-classic` |
| 深靛 | `#312E81` | `#FFFFFF` | `hue-indigo-deep` |
| 鸢尾靛 | `#5856D6` | `#FFFFFF` | `hue-indigo-iris` |
| 牛仔靛 | `#3F51B5` | `#FFFFFF` | `hue-indigo-denim` |
| 雾靛 | `#9FA8DA` | `#000000` | `hue-indigo-mist` |
| 夜靛 | `#252A4A` | `#FFFFFF` | `hue-indigo-night` |

### 紫色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 葡萄紫 | `#6F2DA8` | `#FFFFFF` | `hue-violet-grape` |
| 薰衣草紫 | `#B57EDC` | `#000000` | `hue-violet-lavender` |
| 丁香紫 | `#C8A2C8` | `#000000` | `hue-violet-lilac` |
| 藤紫 | `#C9A0DC` | `#000000` | `hue-violet-wisteria` |
| 梅紫 | `#8E4585` | `#FFFFFF` | `hue-violet-plum` |
| 深紫 | `#5B2C6F` | `#FFFFFF` | `hue-violet-deep` |

### 粉色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 樱花粉 | `#FFB7C5` | `#000000` | `hue-pink-sakura` |
| 玫瑰粉 | `#F48FB1` | `#000000` | `hue-pink-rose` |
| 蜜桃粉 | `#FFD1DC` | `#000000` | `hue-pink-peach` |
| 胭脂粉 | `#E8A0A8` | `#000000` | `hue-pink-blush` |
| 烟粉 | `#C48B9F` | `#000000` | `hue-pink-dusty` |
| 洋红 | `#D63384` | `#000000` | `hue-pink-magenta` |

### 棕色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 咖啡棕 | `#6F4E37` | `#FFFFFF` | `hue-brown-coffee` |
| 焦糖棕 | `#C68E17` | `#000000` | `hue-brown-caramel` |
| 栗棕 | `#954535` | `#FFFFFF` | `hue-brown-chestnut` |
| 可可棕 | `#7B5B4C` | `#FFFFFF` | `hue-brown-cocoa` |
| 驼色 | `#C19A6B` | `#000000` | `hue-brown-camel` |
| 米杏 | `#D8C3A5` | `#000000` | `hue-brown-beige` |

### 中性色系

| 名称 | 基准 HEX | 同色底文字 | 稳定 ID |
| --- | --- | --- | --- |
| 墨黑 | `#18181B` | `#FFFFFF` | `hue-neutral-ink` |
| 炭灰 | `#3F3F46` | `#FFFFFF` | `hue-neutral-charcoal` |
| 石板灰 | `#64748B` | `#FFFFFF` | `hue-neutral-slate` |
| 银灰 | `#CBD5E1` | `#000000` | `hue-neutral-silver` |
| 象牙白 | `#FFFFF0` | `#000000` | `hue-neutral-ivory` |
| 雪白 | `#FAFAFA` | `#000000` | `hue-neutral-snow` |

## 数据与来源

- `assets/palettes.json` 为可读取的预设数据；变更时保持本表与 JSON 同步，保留既有稳定 ID。
- 经典七色和莫兰迪系列：本仓库 UI 配色设计；二十四节气系列：传统物候意象主题设计。
- 图片参考系列：用户提供的五张图片上的文字标注；以标注 HEX 为准，不从阴影或压缩图片像素反推。
- [香港天文台：二十四节气](https://www.hko.gov.hk/tc/gts/time/24solarterms.htm)用于核对节气名称及顺序，不作为色值来源。
- [W3C：文字对比度](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum)、[W3C：非文本对比度](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)用于核对可访问性要求，不为具体配色背书。

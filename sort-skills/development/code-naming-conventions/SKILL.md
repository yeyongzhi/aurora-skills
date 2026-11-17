---
name: code-naming-conventions
description: 为代码开发中的 Git 分支、静态资源、目录、文件、变量、常量、函数和类型等制定或应用分类命名规范。用户要求代码命名、开发取名规范、分支命名、变量命名或 naming conventions 时使用；不用于产品品牌命名。
metadata:
  platform: all
  tags:
    - naming
    - development
    - git
  version: 1.0.0
---

# 代码开发命名规范

根据命名对象、业务含义和项目上下文给出清晰、一致、可读的名称。先检查项目已有约定及语言、框架惯例；用户明确指定的规则优先。以下规则是缺少项目约定时的默认值，不为统一风格批量重命名已有内容。

## 通用原则

- 使用准确、易懂的英文表达业务含义，优先采用项目已有术语；避免拼音、无意义缩写、含糊的 `data`、`info`、`temp` 和无上下文的数字。
- 名称表达用途或职责，保持简洁；必要时增加限定词区分含义。约定俗成的缩写如 `id`、`url` 可使用，大小写与项目一致。
- 新名称应与同层级、同用途的既有名称一致；不改变外部接口、协议字段、框架约定或依赖工具要求的名称。
- 不清楚业务含义时，先查上下文；无法确认时说明假设，不凭空编造业务术语。

## 分类规则

| 类别 | 默认规则 | 示例 |
| --- | --- | --- |
| Git 分支 | `{类型}-{模块}-{日期}`；模块用 lowerCamelCase，日期使用本地日期 `YYYYMMDD`，各段之间不留空格 | `feature-dataMap-20261117` |
| 目录 | 小写 kebab-case，按业务或职责命名；语言或框架有惯例时遵循其惯例 | `data-map/`、`user-profile/` |
| 静态资源 | 小写 kebab-case，体现对象和用途，保留正确扩展名；同系列可加状态、尺寸等必要标识 | `data-map-empty.svg`、`user-avatar-default.png` |
| 普通文件 | 默认小写 kebab-case；组件、类文件等遵循语言、框架及项目约定 | `format-date.ts`、`UserCard.vue` |
| 变量、参数、对象属性 | 默认 lowerCamelCase，用名词表达内容；集合使用复数或清楚标识集合 | `userName`、`activeUsers` |
| 布尔值 | 使用 `is`、`has`、`can`、`should` 等前缀，表达可判断的状态 | `isVisible`、`hasPermission` |
| 常量 | 真正常量可用 UPPER_SNAKE_CASE；语言或项目已有规则优先，不把所有不可重新赋值的局部变量都写成大写 | `MAX_RETRY_COUNT` |
| 函数、方法 | lowerCamelCase，以动词或动宾结构描述行为 | `getUserProfile`、`calculateTotal` |
| 类、接口、类型、枚举 | PascalCase，用名词或形容词加名词描述；接口前缀等遵循项目约定 | `UserProfile`、`PaymentStatus` |
| 事件与处理函数 | 事件名称遵循框架或项目约定；处理函数可用 `handle` 加动作 | `handleSubmit`、`handleUserSelect` |
| 测试文件 | 跟随项目测试工具和现有文件的命名方式，体现被测对象 | `format-date.test.ts` |

### Git 分支类型

从以下类型选择最符合主要目的的一种：

- `feature`：新增或迭代功能；`fix`：修复问题；`style`：样式调整；`refactor`：重构。
- `test`：测试；`build`：构建、依赖或工程配置；`perf`：性能优化；`ci`：持续集成。
- `docs`：文档；`chore`：杂项维护；`revert`：回退。

模块使用简洁的英文业务名，例如数据地图为 `dataMap`。日期取创建分支当天的本地日期，不使用空格或斜杠。若用户或仓库明确要求其他分支格式或前缀，遵循其要求。命名建议本身不代表创建、切换或删除分支的授权。

## 使用方式

先识别命名类别并检查相关上下文，选择适用规则，给出推荐名称及必要的含义说明；若用户要求多个候选，可提供可区分的备选。实际修改代码时，按任务范围同步更新引用并做适当验证；涉及公开接口或已有数据时，先确认兼容影响，不擅自扩大修改范围。

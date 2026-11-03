---
name: shadcn-vue-component-conventions
description: 在采用 shadcn-vue 的 Vue 前端项目中，根据业务场景选择和组合统一的 UI 组件。用户要求使用 shadcn-vue 开发、调整或审查页面、表单、导航、反馈和交互时使用；不用于强制其他技术栈迁移组件库。
metadata:
  platform: all
  tags:
    - vue
    - shadcn-vue
    - ui-components
    - frontend
  version: 0.2.0
---

# shadcn-vue 组件使用规范

为采用 shadcn-vue 的 Vue 项目提供场景到组件的选择规则，使交互、外观与无障碍行为保持一致。官网组件目录：<https://www.shadcn-vue.com/docs/components>。

## 使用范围和优先级

- 用户明确要求 shadcn-vue，或项目已经采用它时，开发和修改涉及的界面按以下映射选用组件。用户明确要求和项目已有约定优先；不要借此改造无关页面或将其他组件库项目迁移到 shadcn-vue。
- 先检查项目已有的组件、封装、别名及版本；优先复用项目中的 shadcn-vue 组件和业务封装。对应组件缺失时，参照官网当前文档和项目包管理器添加；不要覆盖项目已有定制。无法添加时说明限制，采用符合项目约定的可访问替代方案。
- 匹配组件存在时，业务界面使用组件而不是自己仿制同类控件；组件内部实现、语义性布局元素以及组件库没有覆盖的特殊交互不受此限制。
- 场景映射是本技能的项目约定，不代表官网规定每种场景只有一种实现。根据交互语义、移动端空间和项目实际组件版本选择；需要时查询官网对应组件的用法和无障碍要求。

## 场景与组件

以下按官网 Components 目录逐项列出；分类与选择依据为本技能约定。核对日期：2026-11-03。AI Elements 为官网独立目录，不计入本表；组件导出名称和 API 以项目版本为准。

### 通用与内容展示

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Button | <https://www.shadcn-vue.com/docs/components/button> | 执行操作 | 使用变体表达操作层级，图标按钮提供名称。 |
| Button Group | <https://www.shadcn-vue.com/docs/components/button-group> | 组合相关操作 | 用于紧密关联的按钮，互斥状态选择优先 Toggle Group。 |
| Aspect Ratio | <https://www.shadcn-vue.com/docs/components/aspect-ratio> | 固定媒体比例 | 图片和视频需要保持宽高比时使用。 |
| Avatar | <https://www.shadcn-vue.com/docs/components/avatar> | 用户或实体头像 | 组合图片与加载失败时的 Fallback。 |
| Badge | <https://www.shadcn-vue.com/docs/components/badge> | 状态与分类标记 | 展示短标签，操作入口使用 Button。 |
| Card | <https://www.shadcn-vue.com/docs/components/card> | 分组展示内容 | 按需组合标题、描述、正文和操作区。 |
| Item | <https://www.shadcn-vue.com/docs/components/item> | 列表内容项 | 用于包含图标、标题、描述及操作的结构化条目。 |
| Kbd | <https://www.shadcn-vue.com/docs/components/kbd> | 键盘快捷键提示 | 展示按键组合，不承担快捷键事件处理。 |
| Separator | <https://www.shadcn-vue.com/docs/components/separator> | 内容分隔 | 用组件统一水平或垂直分隔。 |
| Typography | <https://www.shadcn-vue.com/docs/components/typography> | 正文与标题排版 | 遵循官网排版示例与项目文本层级。 |
| Code Block | <https://www.shadcn-vue.com/docs/components/code-block> | 源码展示 | 展示代码并按需提供语言标记和复制操作。 |
| Marker | <https://www.shadcn-vue.com/docs/components/marker> | 内容标注 | 对需要强调或定位的内容采用官网对应标记模式。 |

### 表单与输入

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Input | <https://www.shadcn-vue.com/docs/components/input> | 单行文本输入 | 多行内容使用 Textarea。 |
| Textarea | <https://www.shadcn-vue.com/docs/components/textarea> | 多行文本输入 | 长说明、备注或自由文本使用。 |
| Input Group | <https://www.shadcn-vue.com/docs/components/input-group> | 带前后缀的输入 | 组合输入控件与附加文本、图标或操作。 |
| Label | <https://www.shadcn-vue.com/docs/components/label> | 控件标签 | 通过关联标识为控件提供可访问名称。 |
| Field | <https://www.shadcn-vue.com/docs/components/field> | 字段布局与状态 | 组合标签、说明和错误信息，传递无效状态。 |
| Form | <https://www.shadcn-vue.com/docs/components/form> | 表单校验与提交 | 按项目已有校验方案采用对应官网组合。 |
| Checkbox | <https://www.shadcn-vue.com/docs/components/checkbox> | 独立多选或同意项 | 与即时开关区分，多个选项允许独立选中。 |
| Radio Group | <https://www.shadcn-vue.com/docs/components/radio-group> | 互斥选项 | 少量选项需要同时可见时使用。 |
| Switch | <https://www.shadcn-vue.com/docs/components/switch> | 功能启用或禁用 | 适合即时生效的二元设置。 |
| Select | <https://www.shadcn-vue.com/docs/components/select> | 固定选项选择 | 无需搜索时使用，选项多且需检索时考虑 Combobox。 |
| Native Select | <https://www.shadcn-vue.com/docs/components/native-select> | 原生下拉选择 | 明确需要平台原生体验时使用库提供的封装。 |
| Combobox | <https://www.shadcn-vue.com/docs/components/combobox> | 可搜索选项选择 | 候选项较多或需要输入筛选时使用。 |
| Number Field | <https://www.shadcn-vue.com/docs/components/number-field> | 数值输入与步进 | 需要数值范围、格式或增减操作时使用。 |
| Slider | <https://www.shadcn-vue.com/docs/components/slider> | 范围内连续调节 | 适合音量等近似调节，精确输入搭配数值控件。 |
| Tags Input | <https://www.shadcn-vue.com/docs/components/tags-input> | 多个标签输入 | 需要增加、删除多个离散值时使用。 |
| Input OTP | <https://www.shadcn-vue.com/docs/components/input-otp> | 一次性验证码输入 | 用于分格验证码，遵循当前版本 API。 |
| Pin Input | <https://www.shadcn-vue.com/docs/components/pin-input> | 分格短码输入 | 用于 PIN 等短码，与 Input OTP 按版本和输入语义选择。 |
| Calendar | <https://www.shadcn-vue.com/docs/components/calendar> | 内嵌单日期选择 | 页面直接展示日历时使用。 |
| Range Calendar | <https://www.shadcn-vue.com/docs/components/range-calendar> | 日期范围选择 | 需要开始和结束日期时使用。 |
| Date Picker | <https://www.shadcn-vue.com/docs/components/date-picker> | 日期输入与浮层选择 | 将日历与触发器组合成紧凑日期输入。 |
| Questionnaire | <https://www.shadcn-vue.com/docs/components/questionnaire> | 问卷式信息收集 | 多问题收集按官网结构组合，业务校验由项目处理。 |

### 交互与浮层

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Accordion | <https://www.shadcn-vue.com/docs/components/accordion> | 多个可展开内容段 | FAQ 或分组详情需要统一展开交互时使用。 |
| Collapsible | <https://www.shadcn-vue.com/docs/components/collapsible> | 单个内容区展开收起 | 简单折叠区域使用，成组折叠考虑 Accordion。 |
| Toggle | <https://www.shadcn-vue.com/docs/components/toggle> | 单个按压状态 | 工具栏格式等状态操作使用，设置开关用 Switch。 |
| Toggle Group | <https://www.shadcn-vue.com/docs/components/toggle-group> | 一组状态切换 | 按需配置单选或多选，不手写按钮选中逻辑。 |
| Dialog | <https://www.shadcn-vue.com/docs/components/dialog> | 模态任务与编辑 | 需要独立任务上下文时使用，提供标题和焦点管理。 |
| Alert Dialog | <https://www.shadcn-vue.com/docs/components/alert-dialog> | 重要操作确认 | 删除等需明确确认的操作使用并说明后果。 |
| Sheet | <https://www.shadcn-vue.com/docs/components/sheet> | 侧边任务或详情 | 保留页面上下文的侧边面板使用。 |
| Drawer | <https://www.shadcn-vue.com/docs/components/drawer> | 抽屉式交互 | 移动端或需要抽屉交互时使用。 |
| Popover | <https://www.shadcn-vue.com/docs/components/popover> | 可交互浮层 | 小型表单、筛选器等轻量交互使用。 |
| Tooltip | <https://www.shadcn-vue.com/docs/components/tooltip> | 简短辅助说明 | 非交互提示使用，必要信息不能仅依赖悬停。 |
| Hover Card | <https://www.shadcn-vue.com/docs/components/hover-card> | 对象补充预览 | 悬停预览资料，核心操作需另有可访问入口。 |
| Dropdown Menu | <https://www.shadcn-vue.com/docs/components/dropdown-menu> | 触发式操作菜单 | 更多操作使用，值选择用 Select。 |
| Context Menu | <https://www.shadcn-vue.com/docs/components/context-menu> | 上下文操作菜单 | 右键或对应上下文触发时使用。 |
| Command | <https://www.shadcn-vue.com/docs/components/command> | 命令搜索与选择 | 快捷命令面板或可检索动作列表使用。 |
| Menubar | <https://www.shadcn-vue.com/docs/components/menubar> | 应用菜单栏 | 桌面式多级命令菜单使用。 |

### 导航与布局

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Breadcrumb | <https://www.shadcn-vue.com/docs/components/breadcrumb> | 层级路径 | 展示当前位置及父级入口。 |
| Navigation Menu | <https://www.shadcn-vue.com/docs/components/navigation-menu> | 站点主导航 | 多层级站点入口使用，动作菜单用 Dropdown Menu。 |
| Sidebar | <https://www.shadcn-vue.com/docs/components/sidebar> | 应用侧栏导航 | 统一侧栏展开、收起与响应式行为。 |
| Tabs | <https://www.shadcn-vue.com/docs/components/tabs> | 同级面板切换 | 同一上下文切换内容，页面跳转遵循路由语义。 |
| Pagination | <https://www.shadcn-vue.com/docs/components/pagination> | 分批浏览数据 | 与真实页码、总量及加载状态联动。 |
| Stepper | <https://www.shadcn-vue.com/docs/components/stepper> | 多步骤流程 | 展示步骤状态，校验和步骤跳转由业务控制。 |
| Scroll Area | <https://www.shadcn-vue.com/docs/components/scroll-area> | 受控滚动区域 | 需要统一滚动条或局部滚动时使用。 |
| Resizable | <https://www.shadcn-vue.com/docs/components/resizable> | 可调整面板 | 用户需要拖动改变区域大小时使用。 |
| Carousel | <https://www.shadcn-vue.com/docs/components/carousel> | 轮播内容 | 多个媒体或内容项需要滑动切换时使用。 |

### 反馈与数据

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Alert | <https://www.shadcn-vue.com/docs/components/alert> | 持续可见提示 | 页内警告、错误或说明使用。 |
| Empty | <https://www.shadcn-vue.com/docs/components/empty> | 无数据或无结果 | 说明原因并按需提供下一步操作。 |
| Skeleton | <https://www.shadcn-vue.com/docs/components/skeleton> | 内容加载占位 | 结构已知时使用并与实际布局对应。 |
| Spinner | <https://www.shadcn-vue.com/docs/components/spinner> | 进行中状态 | 不可量化的短时等待使用。 |
| Progress | <https://www.shadcn-vue.com/docs/components/progress> | 可量化进度 | 已知完成比例时使用，不伪造进度。 |
| Sonner | <https://www.shadcn-vue.com/docs/components/sonner> | 短暂操作通知 | 保存、复制等结果反馈优先使用。 |
| Toast | <https://www.shadcn-vue.com/docs/components/toast> | 既有通知实现 | 先核对当前文档状态，新实现优先 Sonner，既有实现按项目版本维护。 |
| Table | <https://www.shadcn-vue.com/docs/components/table> | 基础表格 | 简单结构化数据展示使用。 |
| Data Table | <https://www.shadcn-vue.com/docs/components/data-table> | 复杂数据表格 | 排序、筛选、分页和选择等通过官网组合实现。 |
| Chart | <https://www.shadcn-vue.com/docs/components/chart> | 数据可视化 | 按数据关系选择图形并提供清晰标签。 |

### 消息与过程展示

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 |
| --- | --- | --- | --- |
| Attachment | <https://www.shadcn-vue.com/docs/components/attachment> | 附件展示 | 文件或媒体附件按官网结构展示。 |
| Bubble | <https://www.shadcn-vue.com/docs/components/bubble> | 气泡内容 | 消息气泡或类似对话内容使用。 |
| Message | <https://www.shadcn-vue.com/docs/components/message> | 消息条目 | 组合消息内容与相关状态，注意与 AI Elements 同名组件区分。 |
| Message Scroller | <https://www.shadcn-vue.com/docs/components/message-scroller> | 消息列表滚动 | 连续消息流需要滚动和跟随行为时使用。 |
| Trace | <https://www.shadcn-vue.com/docs/components/trace> | 过程轨迹 | 过程记录按官网当前结构呈现。 |

## 实施检查

1. 确认当前任务涉及的交互场景，按映射选择组件并查看项目现有实现；组件名称或 API 因版本不同而变化时，以项目实际代码及对应版本文档为准。
2. 使用组件的现有变体和主题语义变量，保持项目样式一致；通过组合组件实现业务行为，保留键盘操作、焦点、标签和状态反馈。
3. 验证涉及的主要交互、窄屏布局和必要的类型检查或构建。遇到组件缺失、与既有约定冲突或需要新增依赖时，在结果中说明实际选择。

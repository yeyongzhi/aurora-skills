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
  version: 0.3.0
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

“必须使用的场景”是本仓库的条件式约定：只有当前任务需要该交互时才采用，不要求为凑齐组件增加功能；仍遵循用户要求、项目既有封装及组件可用性的优先级。若多个组件场景重叠，按交互语义选择，不要求重复使用。Typography、Form、Data Table 等组合或排版模式复用项目实现，不假定存在同名可安装组件。

### 通用与内容展示

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Button | <https://www.shadcn-vue.com/docs/components/button> | 执行操作 | 使用变体表达操作层级，图标按钮提供名称。 | 界面提供提交、保存、复制、删除等点击操作入口时。 |
| Button Group | <https://www.shadcn-vue.com/docs/components/button-group> | 组合相关操作 | 用于紧密关联的按钮，互斥状态选择优先 Toggle Group。 | 两个及以上相关操作需要组成相连按钮组时。 |
| Aspect Ratio | <https://www.shadcn-vue.com/docs/components/aspect-ratio> | 固定媒体比例 | 图片和视频需要保持宽高比时使用。 | 媒体容器必须在尺寸变化或加载前后保持指定宽高比时。 |
| Avatar | <https://www.shadcn-vue.com/docs/components/avatar> | 用户或实体头像 | 组合图片与加载失败时的 Fallback。 | 展示用户、成员或实体头像，并需要统一尺寸与加载失败占位时。 |
| Badge | <https://www.shadcn-vue.com/docs/components/badge> | 状态与分类标记 | 展示短标签，操作入口使用 Button。 | 以短标签表达状态、分类、数量或属性时。 |
| Card | <https://www.shadcn-vue.com/docs/components/card> | 分组展示内容 | 按需组合标题、描述、正文和操作区。 | 明确需要卡片式内容分组，且包含标题、正文或操作区域时。 |
| Item | <https://www.shadcn-vue.com/docs/components/item> | 列表内容项 | 用于包含图标、标题、描述及操作的结构化条目。 | 以统一条目组合图标、标题、描述及尾部操作时。 |
| Kbd | <https://www.shadcn-vue.com/docs/components/kbd> | 键盘快捷键提示 | 展示按键组合，不承担快捷键事件处理。 | 在界面中展示快捷键或按键组合时。 |
| Separator | <https://www.shadcn-vue.com/docs/components/separator> | 内容分隔 | 用组件统一水平或垂直分隔。 | 相邻内容或操作组需要独立的水平、垂直分隔线时。 |
| Typography | <https://www.shadcn-vue.com/docs/components/typography> | 正文与标题排版 | 遵循官网排版示例与项目文本层级。 | 新增标题、段落、列表或引用等文本排版时，必须沿用项目排版规范；不要求安装同名组件。 |
| Code Block | <https://www.shadcn-vue.com/docs/components/code-block> | 源码展示 | 展示代码并按需提供语言标记和复制操作。 | 提供独立的代码展示区，并需要语言标记、高亮或复制操作时。 |
| Marker | <https://www.shadcn-vue.com/docs/components/marker> | 内容标注 | 对需要强调或定位的内容采用官网对应标记模式。 | 需要按项目约定对内容添加定位或强调标记时。 |

### 表单与输入

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Input | <https://www.shadcn-vue.com/docs/components/input> | 单行文本输入 | 多行内容使用 Textarea。 | 需要用户输入单行自由文本，且无更专用输入组件时。 |
| Textarea | <https://www.shadcn-vue.com/docs/components/textarea> | 多行文本输入 | 长说明、备注或自由文本使用。 | 需要输入备注、说明等多行自由文本时。 |
| Input Group | <https://www.shadcn-vue.com/docs/components/input-group> | 带前后缀的输入 | 组合输入控件与附加文本、图标或操作。 | 输入框内需要组合前后缀、图标、单位或操作按钮时。 |
| Label | <https://www.shadcn-vue.com/docs/components/label> | 控件标签 | 通过关联标识为控件提供可访问名称。 | 为表单控件提供可见标签时；字段封装已提供标签则复用封装。 |
| Field | <https://www.shadcn-vue.com/docs/components/field> | 字段布局与状态 | 组合标签、说明和错误信息，传递无效状态。 | 同一字段需要统一组织控件、标签、说明或校验错误时。 |
| Form | <https://www.shadcn-vue.com/docs/components/form> | 表单校验与提交 | 按项目已有校验方案采用对应官网组合。 | 表单涉及校验与提交时，必须使用项目既定表单组合；不强制安装同名组件。 |
| Checkbox | <https://www.shadcn-vue.com/docs/components/checkbox> | 独立多选或同意项 | 与即时开关区分，多个选项允许独立选中。 | 需要多个选项独立勾选，或提交前确认同意事项时。 |
| Radio Group | <https://www.shadcn-vue.com/docs/components/radio-group> | 互斥选项 | 少量选项需要同时可见时使用。 | 一组互斥值需要同时展示，且不属于内容面板切换时。 |
| Switch | <https://www.shadcn-vue.com/docs/components/switch> | 功能启用或禁用 | 适合即时生效的二元设置。 | 二元设置需要表达启用或禁用并立即生效时。 |
| Select | <https://www.shadcn-vue.com/docs/components/select> | 固定选项选择 | 无需搜索时使用，选项多且需检索时考虑 Combobox。 | 从固定候选值中选择一个值，使用下拉交互且无需搜索时。 |
| Native Select | <https://www.shadcn-vue.com/docs/components/native-select> | 原生下拉选择 | 明确需要平台原生体验时使用库提供的封装。 | 用户或项目明确要求平台原生下拉交互时，使用库封装。 |
| Combobox | <https://www.shadcn-vue.com/docs/components/combobox> | 可搜索选项选择 | 候选项较多或需要输入筛选时使用。 | 从候选集合选择值，并需要输入搜索或筛选候选项时。 |
| Number Field | <https://www.shadcn-vue.com/docs/components/number-field> | 数值输入与步进 | 需要数值范围、格式或增减操作时使用。 | 输入数值并需要范围、步进或格式控制时。 |
| Slider | <https://www.shadcn-vue.com/docs/components/slider> | 范围内连续调节 | 适合音量等近似调节，精确输入搭配数值控件。 | 通过拖动在有界范围内进行连续或分档调节时。 |
| Tags Input | <https://www.shadcn-vue.com/docs/components/tags-input> | 多个标签输入 | 需要增加、删除多个离散值时使用。 | 在一个字段中新增、移除多个标签值时。 |
| Input OTP | <https://www.shadcn-vue.com/docs/components/input-otp> | 一次性验证码输入 | 用于分格验证码，遵循当前版本 API。 | 输入一次性验证码，并需要分格、粘贴或自动前进交互时。 |
| Pin Input | <https://www.shadcn-vue.com/docs/components/pin-input> | 分格短码输入 | 用于 PIN 等短码，与 Input OTP 按版本和输入语义选择。 | 输入 PIN 等分格短码，且项目版本采用 Pin Input 实现时。 |
| Calendar | <https://www.shadcn-vue.com/docs/components/calendar> | 内嵌单日期选择 | 页面直接展示日历时使用。 | 页面或面板中直接展示单日期选择日历时。 |
| Range Calendar | <https://www.shadcn-vue.com/docs/components/range-calendar> | 日期范围选择 | 需要开始和结束日期时使用。 | 直接展示用于选择开始和结束日期的范围日历时。 |
| Date Picker | <https://www.shadcn-vue.com/docs/components/date-picker> | 日期输入与浮层选择 | 将日历与触发器组合成紧凑日期输入。 | 需要紧凑日期输入，通过触发器打开日历选择时。 |
| Questionnaire | <https://www.shadcn-vue.com/docs/components/questionnaire> | 问卷式信息收集 | 多问题收集按官网结构组合，业务校验由项目处理。 | 明确采用问卷式交互收集一组问题的回答时。 |

### 交互与浮层

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Accordion | <https://www.shadcn-vue.com/docs/components/accordion> | 多个可展开内容段 | FAQ 或分组详情需要统一展开交互时使用。 | 多个内容段需要形成统一的折叠面板组时。 |
| Collapsible | <https://www.shadcn-vue.com/docs/components/collapsible> | 单个内容区展开收起 | 简单折叠区域使用，成组折叠考虑 Accordion。 | 单个内容区需要通过触发器展开、收起时。 |
| Toggle | <https://www.shadcn-vue.com/docs/components/toggle> | 单个按压状态 | 工具栏格式等状态操作使用，设置开关用 Switch。 | 单个操作需要表达持续的按压状态，如加粗或置顶时。 |
| Toggle Group | <https://www.shadcn-vue.com/docs/components/toggle-group> | 一组状态切换 | 按需配置单选或多选，不手写按钮选中逻辑。 | 一组工具按钮需要表达单选或多选的持续状态时。 |
| Dialog | <https://www.shadcn-vue.com/docs/components/dialog> | 模态任务与编辑 | 需要独立任务上下文时使用，提供标题和焦点管理。 | 通过模态弹窗完成设置、编辑或其他独立任务时。 |
| Alert Dialog | <https://www.shadcn-vue.com/docs/components/alert-dialog> | 重要操作确认 | 删除等需明确确认的操作使用并说明后果。 | 危险或不可逆操作在执行前明确需要用户确认时。 |
| Sheet | <https://www.shadcn-vue.com/docs/components/sheet> | 侧边任务或详情 | 保留页面上下文的侧边面板使用。 | 需要从页面侧边打开任务或详情面板并保留原页面上下文时。 |
| Drawer | <https://www.shadcn-vue.com/docs/components/drawer> | 抽屉式交互 | 移动端或需要抽屉交互时使用。 | 产品明确采用抽屉交互，尤其是移动端底部抽屉时。 |
| Popover | <https://www.shadcn-vue.com/docs/components/popover> | 可交互浮层 | 小型表单、筛选器等轻量交互使用。 | 触发器附近需要展示可交互的小型表单、筛选器或面板时。 |
| Tooltip | <https://www.shadcn-vue.com/docs/components/tooltip> | 简短辅助说明 | 非交互提示使用，必要信息不能仅依赖悬停。 | 图标操作或截断内容需要非交互的简短辅助说明时；必要名称同时提供可访问标签。 |
| Hover Card | <https://www.shadcn-vue.com/docs/components/hover-card> | 对象补充预览 | 悬停预览资料，核心操作需另有可访问入口。 | 悬停或聚焦对象时需要展示较丰富的补充预览时。 |
| Dropdown Menu | <https://www.shadcn-vue.com/docs/components/dropdown-menu> | 触发式操作菜单 | 更多操作使用，值选择用 Select。 | 点击更多操作等触发器后，需要展示一组命令菜单时。 |
| Context Menu | <https://www.shadcn-vue.com/docs/components/context-menu> | 上下文操作菜单 | 右键或对应上下文触发时使用。 | 需要对目标对象提供右键或上下文操作菜单时。 |
| Command | <https://www.shadcn-vue.com/docs/components/command> | 命令搜索与选择 | 快捷命令面板或可检索动作列表使用。 | 需要按文本检索并执行命令、动作或导航项时。 |
| Menubar | <https://www.shadcn-vue.com/docs/components/menubar> | 应用菜单栏 | 桌面式多级命令菜单使用。 | 应用顶部提供文件、编辑等一排桌面式命令菜单时。 |

### 导航与布局

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Breadcrumb | <https://www.shadcn-vue.com/docs/components/breadcrumb> | 层级路径 | 展示当前位置及父级入口。 | 需要展示当前位置的层级路径及父级导航入口时。 |
| Navigation Menu | <https://www.shadcn-vue.com/docs/components/navigation-menu> | 站点主导航 | 多层级站点入口使用，动作菜单用 Dropdown Menu。 | 站点主导航需要统一组织多层级页面入口或导航浮层时。 |
| Sidebar | <https://www.shadcn-vue.com/docs/components/sidebar> | 应用侧栏导航 | 统一侧栏展开、收起与响应式行为。 | 应用提供可展开、收起或响应式的侧栏导航，且项目未指定其他侧栏封装时。 |
| Tabs | <https://www.shadcn-vue.com/docs/components/tabs> | 同级面板切换 | 同一上下文切换内容，页面跳转遵循路由语义。 | 同一上下文中需要通过标签切换同级内容面板时。 |
| Pagination | <https://www.shadcn-vue.com/docs/components/pagination> | 分批浏览数据 | 与真实页码、总量及加载状态联动。 | 数据按页浏览，并需要上一页、下一页或页码入口时。 |
| Stepper | <https://www.shadcn-vue.com/docs/components/stepper> | 多步骤流程 | 展示步骤状态，校验和步骤跳转由业务控制。 | 多步骤任务需要呈现当前步骤、完成状态与步骤导航时。 |
| Scroll Area | <https://www.shadcn-vue.com/docs/components/scroll-area> | 受控滚动区域 | 需要统一滚动条或局部滚动时使用。 | 应用内容区需要独立滚动或统一滚动条时；组件内部及编辑器自管滚动沿用其实现。 |
| Resizable | <https://www.shadcn-vue.com/docs/components/resizable> | 可调整面板 | 用户需要拖动改变区域大小时使用。 | 用户需要通过拖动分隔条调整相邻面板尺寸时。 |
| Carousel | <https://www.shadcn-vue.com/docs/components/carousel> | 轮播内容 | 多个媒体或内容项需要滑动切换时使用。 | 内容明确采用轮播或滑动逐项浏览交互时。 |

### 反馈与数据

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Alert | <https://www.shadcn-vue.com/docs/components/alert> | 持续可见提示 | 页内警告、错误或说明使用。 | 警告、错误或说明需要持续显示在页面内容中时。 |
| Empty | <https://www.shadcn-vue.com/docs/components/empty> | 无数据或无结果 | 说明原因并按需提供下一步操作。 | 列表、搜索或内容区域没有数据，需要展示空状态时。 |
| Skeleton | <https://www.shadcn-vue.com/docs/components/skeleton> | 内容加载占位 | 结构已知时使用并与实际布局对应。 | 异步加载的内容结构已知，需要按最终布局展示占位时。 |
| Spinner | <https://www.shadcn-vue.com/docs/components/spinner> | 进行中状态 | 不可量化的短时等待使用。 | 异步操作需要等待指示，且无法给出真实完成比例时。 |
| Progress | <https://www.shadcn-vue.com/docs/components/progress> | 可量化进度 | 已知完成比例时使用，不伪造进度。 | 任务具有可计算的完成比例，需要展示进度时。 |
| Sonner | <https://www.shadcn-vue.com/docs/components/sonner> | 短暂操作通知 | 保存、复制等结果反馈优先使用。 | 保存、复制等操作需要不阻断流程的短暂结果通知时。 |
| Toast | <https://www.shadcn-vue.com/docs/components/toast> | 既有通知实现 | 先核对当前文档状态，新实现优先 Sonner，既有实现按项目版本维护。 | 维护项目既有 Toast 通知时沿用；新增通知采用 Sonner，不强制引入 Toast。 |
| Table | <https://www.shadcn-vue.com/docs/components/table> | 基础表格 | 简单结构化数据展示使用。 | 按行列展示简单结构化数据，且无需复杂表格状态管理时。 |
| Data Table | <https://www.shadcn-vue.com/docs/components/data-table> | 复杂数据表格 | 排序、筛选、分页和选择等通过官网组合实现。 | 表格需要排序、筛选、选择或分页等交互状态时，采用项目已有的数据表格组合。 |
| Chart | <https://www.shadcn-vue.com/docs/components/chart> | 数据可视化 | 按数据关系选择图形并提供清晰标签。 | 需要用图形表达数据趋势、分布或比较关系时。 |

### 消息与过程展示

| 组件 | 官网链接 | 组件用途场景 | 使用组件和选择依据 | 必须使用的场景 |
| --- | --- | --- | --- | --- |
| Attachment | <https://www.shadcn-vue.com/docs/components/attachment> | 附件展示 | 文件或媒体附件按官网结构展示。 | 消息或内容中需要展示文件、媒体附件及其相关操作时。 |
| Bubble | <https://www.shadcn-vue.com/docs/components/bubble> | 气泡内容 | 消息气泡或类似对话内容使用。 | 界面明确使用气泡形式呈现对话内容时。 |
| Message | <https://www.shadcn-vue.com/docs/components/message> | 消息条目 | 组合消息内容与相关状态，注意与 AI Elements 同名组件区分。 | 需要统一组织消息内容、作者信息及发送状态的条目时。 |
| Message Scroller | <https://www.shadcn-vue.com/docs/components/message-scroller> | 消息列表滚动 | 连续消息流需要滚动和跟随行为时使用。 | 连续消息流需要自动跟随、历史浏览或回到底部交互时。 |
| Trace | <https://www.shadcn-vue.com/docs/components/trace> | 过程轨迹 | 过程记录按官网当前结构呈现。 | 需要展示任务、执行步骤或事件的过程轨迹时。 |

## 实施检查

1. 确认当前任务涉及的交互场景，按映射选择组件并查看项目现有实现；组件名称或 API 因版本不同而变化时，以项目实际代码及对应版本文档为准。
2. 使用组件的现有变体和主题语义变量，保持项目样式一致；通过组合组件实现业务行为，保留键盘操作、焦点、标签和状态反馈。
3. 验证涉及的主要交互、窄屏布局和必要的类型检查或构建。遇到组件缺失、与既有约定冲突或需要新增依赖时，在结果中说明实际选择。

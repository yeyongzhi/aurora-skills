---
name: generate-x-ui
description: 按 x-ui-spec 规范仓库的组件契约（spec.json/spec.md）与适配画像，在目标前端项目中真实生成 X 系列组件库实现（组件代码 + api.md + demo + 冒烟测试 + 契约覆盖矩阵）。用户提到生成 X 组件、按 x-ui-spec 契约生成、generate-x-ui、X 组件库跨库实现时使用；不用于与该规范仓库无关的普通组件开发。
platform: all
tags:
  - frontend
  - code-generation
  - component-library
version: 0.2.0
---

# 按 x-ui-spec 契约生成 X 组件库（generate-x-ui）

把「一份规范 + N 份实现」落地：读取 x-ui-spec 规范仓库的组件契约与目标组合的适配画像，在目标项目中生成完全适配的组件实现，并以验收用例冒烟 + 契约覆盖矩阵收尾。**spec.json 是单一事实源**，生成是「按数据填实现」而非凭感觉重写。

## 前置输入

1. **规范仓库**（只读，禁止修改/提交）：
   - 本机路径：`E:\Code\x-ui-spec`（历史机器为 `D:\Code\x-ui-spec`；以实际 clone 为准，远端 `yeyongzhi/x-ui-spec`，develop 分支）。
   - 生成前先 `git pull` 并跑 `node scripts/validate-specs.mjs` 确认全部 spec.json 合法。
2. **目标组合三要素**（缺一项先问用户）：系列（pc/mobile/map）+ 框架（Vue3/React）+ 组件库（naive-ui/element-plus/antd…）。系列是一次生成单元，不允许跨系列混装。
3. **目标项目就绪要求**：已装目标组件库且版本满足画像 §0 版本门槛；有 Pinia 全局主题 store（componentSize + 明暗 mode）、共享回调工具 `callEventHandlers`、Vitest（jsdom）环境；无则先按画像 §4/§3 搭建。
4. **外部依赖**：echarts（XCharts）、xlsx（XDataTable 导出）；文档预览渲染器按画像缺口方案处理。

## 执行步骤

1. **读规范**：读 `conventions/`（naming/xprops/theming/structure/spec-format）→ 读目标画像 `adapters/<框架-库>.md` 全文 → 逐组件读 `series/<系列>/<组件>/spec.json`（主数据）与 `spec.md`（行为/边界/验收用例细节）。
2. **规划批次**：按画像 §1 映射表与复杂度分批（pc 系列参考顺序：基础组件 → 表单类 → 展示类 → 弹层反馈复合类）。**先小批量 3–5 个组件验证质量**（类型检查 + 构建 + 冒烟全过）再铺开；大批量建议派子代理并行，每个子代理只负责一批并给出同样的质量证明。
3. **逐组件生成**，目录与文件职责严格遵守 `conventions/structure.md`：
   - `src/components/ui/X<名>/`：`index.ts`（导出组件与公共类型）+ `index.vue`（实现）+ `constant.ts`（内置默认/映射表，命名 `X_<组件蛇形大写>_<用途>`）+ `api.md`（目标库视角 API 文档，标注对应 spec 来源）。
   - `XProps` 声明为 `Partial<对应库组件 Props>`（类型从目标库导入）；合并优先级恒为 `XProps.xxx ＞ 语义 prop ＞ 内置默认/全局`，spec behaviors 中的字段级例外优先。
   - 契约数据数组 → 目标库子组件/数据 prop 的转换按画像 §1/§7 手法（如 options→v-for 子组件、columns→v-for 列组件）。
   - **双向绑定写法**：Vue 组合的 demo/示例/文档一律以 `v-model` 为主用例（conventions/xprops.md 写法推荐）；XProps.value/onChange 旧写法只允许出现在标注「迁移兼容/旧写法」的验收用例中。
   - **画像 §8 中标注「生成前须解决」的 P0 缺口适配方案必须落实**（如溢出 Tooltip 自实现、回调反查补齐、草稿缓冲、关闭分流、自绘 spinner）；P1 可降级项按画像方案降级。
   - **所有不支持/降级显式记录，禁止静默阉割**；契约正文与实现注释禁基准库专有名词。
   - demo 放 `src/views/test/`（按批次建页），覆盖该组件 spec **全部验收用例并标注用例编号**；提供全局尺寸/明暗切换控件。
   - 每个组件配 Vitest 冒烟测试（验收用例可自动化的部分断言化）。
4. **质量门**（每批结束必须全绿才进下一批）：`vue-tsc --noEmit` + 生产构建零错误 → dev server 真实访问 + Vitest 冒烟：**P0 组件验收用例全过，P1 核心能力用例全过**。
5. **出口收敛与覆盖矩阵**：每批生成后把新组件接入 `src/components/ui/index.ts` 统一出口（同名类型冲突用别名导出），demo 页深路径导入同步收敛到出口；输出契约覆盖矩阵：逐组件表格（组件 | 契约项 | 已实现/降级/缺失 | 原因），写入目标项目（如 `coverage-report.md`），不放规范仓库。

## 注意事项

- spec 与画像冲突时：行为以 spec.json 为准，映射手法以画像为准；确属规范错误时停下报告，不擅自改契约。
- element-plus 组合特别注意：tiny 尺寸降级、两字中文按钮自动插空格需关闭（画像 §4）、Upload 钩子是 props 不是事件、日期 value-format 用小写 `x`。
- **element-plus 组合已验证的坑（2026-12 真实生成沉淀）**：
  - Props/Instance 类型必须 `import type`（rolldown 对值导入的缺失导出直接报错）。
  - Tooltip 关闭动画不能 `transition=""`（falsy 回落默认过渡），须传无 CSS 定义的过渡名。
  - jsdom 下 async-validator CJS interop 损坏（校验 rejection 载荷丢失/卡 validating）：vitest 别名到 ESM 构建，组件内建契约规则子集执行器兜底。
  - Upload 的 onChange 为 nextTick 派发、内部 fileList 不回发 update:file-list（适配层需接管列表）。
  - SFC 顶层 template 注释会产生多根 fragment 导致 attrs 不继承、测试断言错位（模板注释写进区块内）。
  - ElTable 等列注册型组件 mount 后需统一 flush（nextTick + setTimeout(0)）再断言。
  - ElCard `#footer` 插槽 2.14.9 可用（≥2.4.3）；jsdom 中 ElImage/new Image() 永不触发 load，图片加载态断言只能浏览器验证。
- 生成过程发现的画像待核实点，用目标库源码/文档核实后回写画像并在规范仓库提交（中文提交信息），画像状态可从「草案」升「可用」。
- 耗时预估：31 组件全量生成 + 验证通常需多轮批次，**单批 5–6 个组件为宜**（复杂组件如 DatePicker/Upload/Form 单个即可占批次的 1/3 工作量）。

## 安全红线

- 规范仓库全程只读（pull 与本地校验除外），不 commit 不 push，除非用户明确要求回写画像/核实结论。
- 参考源码仓库（如 FrontCore）只读，不改文件不切分支。
- 目标项目与 aurora-skills 的 git 提交/推送必须用户明确要求才执行。

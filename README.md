# aurora-skills

维护一份 Agent Skill 仓库，通过目录链接同步到多个 Agent 的 Skill 目录。仓库是真源，修改已链接的文件立即生效。

**本机同步目前仅支持 Windows（PowerShell 5.1+），无需安装 Python 或 Node.js。** 浏览站点和开发工具是可选功能。

## 快速开始

1. 克隆仓库，在仓库根目录打开 PowerShell。
2. 运行唯一同步入口：

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\link-skills.ps1
   ```

   首次运行会从根目录 `skill-targets.example.json` 创建 `skill-targets.json`，并同步到默认的 `%USERPROFILE%\.agents\skills`。

3. 需要同步到多个目录时，编辑根目录 `skill-targets.json`，再执行同一命令：

   ```json
   {
     "targets": [
       "%USERPROFILE%\\.agents\\skills",
       "%USERPROFILE%\\.workbuddy\\skills"
     ]
   }
   ```

也可以在首次运行前复制示例并填写自己的目标目录。支持 `%USERPROFILE%` 环境变量、绝对路径，以及相对于仓库根目录的路径；重复目录会自动去重。配置格式错误或目标列表为空会报错，不会回退到其他目录。

`skill-targets.json` 保存本机路径，被 Git 忽略；示例随仓库分发。旧的 `scripts/skill-targets.json` 不再读取，请将目标目录填写到根目录配置。

## 日常使用

| 操作 | 需要做什么 |
| --- | --- |
| 修改已链接 Skill 的内容 | 保存即可，所有目标立即生效 |
| 新增或移动 Skill | 再运行同步命令 |
| 删除 Skill 后清理旧链接 | 运行同步命令并加 `-Prune` |
| 拉取仓库更新 | `git pull --ff-only`，然后运行同步命令 |

```powershell
# 仅预览，不创建配置、目录或链接
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\link-skills.ps1 -WhatIf

# 预览清理，再去掉 -WhatIf 执行
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\link-skills.ps1 -Prune -WhatIf
```

脚本递归发现 `sort-skills/` 中的 `SKILL.md`，按目录名平铺链接到每个目标。分类层级不影响 Agent 加载，但 Skill 目录名必须全仓库唯一。

- 使用 Windows junction，不复制内容；保留仓库目录，不要删除链接的源文件夹。
- 重复同步会跳过正确链接，移动后的本仓库链接会更新。
- 同名真实目录或其他仓库链接会报告冲突并保留，不提供强制覆盖。
- `-Prune` 仅清理指向当前仓库且不再属于当前 Skill 列表的链接，不删除目标中的普通目录。
- 同步不会自动拉取远程仓库，也不会自动提交代码。

## 维护 Skill

```text
sort-skills/<分类>/<skill-name>/
  SKILL.md
  scripts/       可选的辅助脚本
  references/    可选的参考资料
  assets/        可选的资源
```

复制 `_templates/skill-template/` 开始编写：目录名与 YAML frontmatter 的 `name` 保持一致，使用小写连字符命名；`description` 写清用途与触发条件。分类按使用场景组织，无需预先建立空分类。

项目维护 Skill 位于 `.agents/skills/maintain-aurora-skills/`，会一起同步，帮助 AI 维护仓库；不进入浏览站点。`_archive/` 保存归档内容，不参与同步。

普通内容维护只需编辑文件并按上表同步。需要本地校验时，首次安装 Python 依赖，然后运行：

```powershell
python -m pip install -r requirements.txt
python scripts/lint-skills.py --strict
```

工具脚本或站点代码变更时再运行开发检查；CI 会自动执行校验、测试和站点构建：

```powershell
python -m unittest discover -s tests -v
powershell -NoProfile -ExecutionPolicy Bypass -File tests/test-link-skills.ps1
cd site
pnpm install
pnpm run build
```

同步回归测试仅在 Windows 运行，并使用临时目录隔离，不修改用户的 Agent 目录。

## 可选：浏览站点

在线浏览：https://yeyongzhi.github.io/aurora-skills/

站点支持搜索、收藏、Markdown/源码阅读、复制、图片预览、文档目录和外观设置。仅浏览或同步 Skill 不需要启动站点。

本地预览需要 Python、Node.js 和 pnpm：

```powershell
python -m pip install -r requirements.txt
cd site
pnpm install
pnpm dev --configLoader native
```

本地开发预览在页面刷新时自动生成最新浏览数据；生成失败时页面会显示错误。`site/data/skills.js` 是本地生成文件，不纳入 Git；同步 Skill 不依赖它。`pnpm run build` 会自动生成数据、检查类型并构建到 `site/dist/`。正式站点需要重新构建并部署后才会更新。

GitHub Actions 在 PR 中校验和构建，在主分支推送后部署同一份产物到 Pages。首次启用需要在仓库 Settings → Pages 中选择 GitHub Actions；仓库地址和 Pages 路径由使用者自行配置。

## 许可证

仓库原创代码和 Skill 内容采用 [MIT License](LICENSE)。第三方依赖遵循各自许可证，详见 `site/pnpm-lock.yaml` 对应的依赖包声明。

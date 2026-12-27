# DSH 紧凑侧栏与轮次导航

[English](README.en.md) · Windows 桌面端 · [MIT](LICENSE)

给 DeepSeek Harness 的对话区多留一点空间。左栏默认从 280 px 缩到 **240 px**，收起时保留 **56 px 图标栏**；用于跳转历史消息的轮次短线移到**主对话区右侧**，悬停预览向左展开。

```text
  展开                         收起
  ┌──────────────┬──────────┐   ┌───┬───────────────────────┐
  │ ＋ 新会话    │  对话    │   │ ＋│  对话                 │
  │ ◇  工作区    │        ─ │   │ ◇ │                     ─ │
  │    标题  2分 │       ━━ │   │ ▤ │                    ━━ │
  │    草稿  1天 │        ─ │   │ … │                     ─ │
  └──────────────┴──────────┘   └───┴───────────────────────┘
```

示意图，不含真实会话。插件保留原生拖动、滚动、悬停和跳转功能。切换会话或开关右面板使用同一套宽度计算，不会单独为某个会话设置左栏宽度。

## 安装

适用于 **DeepSeek Harness Windows 桌面端**，本地验证版本为 `0.4.0-rc.1`。不依赖 Better Sidebar，不需要另外编译。尚未验证其他 DSH 版本、浏览器版或 macOS。

1. 下载 [仓库 ZIP](https://github.com/LkyCo/dsh-compact-navigation/archive/refs/heads/main.zip) 并解压到准备长期保留的目录。也可使用 `git clone https://github.com/LkyCo/dsh-compact-navigation.git`。
2. 在 DSH 打开 **插件 → 添加插件**，选择包含 `package.json` 和 `cordis.patch.yml` 的目录。若使用支持 Git 地址的安装入口，可输入 `https://github.com/LkyCo/dsh-compact-navigation.git`。
3. 确认 **紧凑侧栏与轮次导航** 已启用。若 DSH 提示需要刷新或重启，按提示操作。

本地目录安装使用链接，安装后不要移动或删除该目录。如果你已经安装过同名的 `@local/dsh-compact-navigation`，请勿重复安装。曾使用旧版自定义 CSS 的用户，请先备份并移除重复的侧栏样式，保留其他自定义项。

## 调整布局

打开 **设置 → 通用设置 → 会话偏好 → 紧凑侧栏与轮次导航**。按 Enter 或点到输入框外保存，Esc 取消。**恢复默认**仅重置本插件的参数。要完全撤销布局修改，在插件页停用本插件即可。

| 项目 | 默认值（CSS 像素） |
| --- | --- |
| 左栏基准宽度 / 折叠宽度 / 左右内边距 | 240 / 56 / 10 |
| 导航 / 会话标题 / 时间字号 | 13 / 12.5 / 9.5 |
| 分区标题 / 品牌字号 | 11.5 / 15 |
| 新会话按钮 / 导航行 / 工作区行 / 会话行高度 | 34 / 32 / 30 / 28 |

- 拖动分隔线可调宽，常规宽窗口下按 `Ctrl+B` 收起再展开可回到基准值。默认视觉宽度范围约为 240–380 px；原生宽度低于 280 px 时会触及 240 px 下限。
- 短线代表**对话轮次**，不会移动消息下方的发送时间。少于两轮、正文两侧空间不足或临时会话浮层打开时，短线可能隐藏。
- 本插件使用 DSH 的布局属性和样式选择器。DSH 更新可能改变这些接口。遇到问题请在 [Issues](https://github.com/LkyCo/dsh-compact-navigation/issues) 提供 DSH 版本、系统缩放比例和复现步骤；截图请先遮盖私人信息。

## DSH 0.4 适配

`v1.2.1` 面向 DSH `0.4.0-rc.1`。0.4 的主侧栏/轮次导航结构仍保留原有 `data-slot`、`data-sidebar-*` 与 `data-index` 标记；本版本同时去掉了上一版遗留的构建哈希类名选择器，改用稳定的局部名后缀（例如 `sidebarCol`、`panelRow`、`rowResting`），避免 CSS Modules 哈希变化再次导致整套布局失效。

## 开发

仓库根目录就是插件包，包含预构建的 `client.js`。使用 Node.js 20 或更高版本，无需安装项目依赖：

```sh
node build.mjs          # 将 src/ 和 options.json 合并为 client.js
node build.mjs --check # 确认产物与源码一致
node --check index.js
node --check client.js
```

编辑 [样式](src/sidebar-ui.css)、[设置界面](src/client.js) 或 [参数定义](options.json) 后重新构建，并一起提交 `client.js`。宿主配置校验使用 DSH 自带的 `@deepseek-ai/schemastery`。插件不发起外部网络请求，不读取对话正文，不修改 DSH 安装包。

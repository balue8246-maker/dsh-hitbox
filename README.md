# DSH Hitbox

**给 DeepSeek Harness 的输入框加五个漫画按钮。** 想问进度，点一下喇叭；没听懂，点一下回旋箭头。正在写的半段消息和刚拖进来的附件都留在原地。

![从左到右：OK、SWARM、REPORT、PARDON、HANDOFF](docs/row.png)

[下载可安装 ZIP](https://github.com/balue8246-maker/dsh-hitbox/releases/latest/download/dsh-hitbox.zip) · [交给 AI 安装](INSTALL_FOR_AI.md) · [English](README.en.md) · [反馈问题](https://github.com/balue8246-maker/dsh-hitbox/issues)

## 五个动作

| 按钮 | 什么时候按 | 发送内容 |
| --- | --- | --- |
| 🟢 **OK!!!** | 简单回应 | `OK` |
| 🔴 **SWARM!!!** | 有几件能同时做的事 | 请 AI 并行处理互不冲突的工作 |
| 🟡 **REPORT!!!** | 等了一会儿，想知道做到哪了 | `好了和我汇报下进展` |
| 🔵 **PARDON???** | 刚才的解释太难懂 | `再解释一下，把我当小白来对待，我没听懂` |
| 🟣 **HANDOFF!!!** | 准备换一个会话继续 | 请 AI 写一份可以复制到新会话的交接说明 |

**悬停只播放动画，点击直接发送。** 不用再按回车。运行中尝试插入指令，空闲时正常发送。和手动发消息一样，可能触发模型调用和用量。`OK` 是聊天消息，不是系统授权按钮。插件本身不会创建子助手、迁移定时任务或替你开新会话。

<details>
<summary>查看 SWARM 和 HANDOFF 的完整原文</summary>

**SWARM!!!**

> 别再串行了，能并发就并发，subagents 拉满，只要不会开发踩踏就给我并发加速

**HANDOFF!!!**

> 请给到一个 handoff 我要发给一个新对话线程，继承你的工作、目标、定时任务、工作方式等，给予充分上下文，用 plain text box 形式发给我

</details>

## 安装

在 **DeepSeek Harness 0.3.0-rc.2** 网页界面实测。需要支持本地插件的 DSH 环境，不是浏览器扩展，也不适用于普通 DeepSeek 聊天网页。非官方社区插件。

**交给 AI：** 把上面的 ZIP 发给能操作目标 DSH 的助手，附上这句话：

> 请按压缩包内 INSTALL_FOR_AI.md，把 DSH Hitbox 安装到当前 DSH 配置。先检查兼容性和重复安装，装好后确认五个按钮可见，不要点击发消息。

**手动装：** 在运行 DSH 的机器上解压到长期保留的位置。在「插件 → 添加插件」选择包含 `package.json` 的 `dsh-hitbox` 目录。确认安装后打开一个会话，必要时刷新页面。**装好别删解压目录**，本地安装会链接到它。无需 npm 安装依赖、编译或配置密钥。

同一配置下的所有会话都可用。不想用了，在插件管理里停用或移除 DSH Hitbox，再处理解压目录。如果已装过同名自制版，先确认是否替换，避免出现两套按钮。

## 布局与手感

输入框右侧够宽就竖排，留白不足就收成一行，末尾和输入框对齐。图案和字母分别回弹，按钮位置不动。系统开启「减弱动态效果」时停用动效。

| 默认 | 悬停 OK | 悬停 PARDON |
|:--:|:--:|:--:|
| ![竖排](docs/column.png) | ![拇指弹起](docs/ok.png) | ![回旋箭头转动](docs/pardon.png) |

## 数据边界与开发

- 只向按钮所在会话提交固定文本，附件列表为空。不会读取你的草稿或把附件一起发出。消息仍走 DSH 原有的会话与模型服务。
- 图形为内嵌 SVG；没有额外网络请求、统计服务或后台任务。主机入口为空。五个按钮共用会话权限、输入禁用检查和防连点锁。
- 如果发送结果不明，请先检查会话再重试。快捷键不会自动补发。
- 想改文案，看 [src/client.js](src/client.js) 和 [check.mjs](check.mjs)；图形在 [src/ink.mjs](src/ink.mjs)，动效在 [src/hitbox.css](src/hitbox.css)。维护者用现代 Node.js 运行 `node build.mjs` 和 `node check.mjs`。测试使用模拟会话，不发送真实消息。

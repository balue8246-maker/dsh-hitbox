# DSH Hitbox · 给安装助手 / For the installing assistant

仅在用户要求安装时执行。目标是用户指定的 DeepSeek Harness 配置，安装会影响该配置下所有会话。无需安装 npm 包、编译、提供凭据、手改配置或重启服务。

1. **检查环境。** 确认能操作目标 DSH 主机。通过 `cordis_inspect` 的 Host `Runtime.getVersion` 查看版本，核对 `package.json` 的 `engines.dsh`（本版实测 `0.3.0-rc.4` 和 `rc.5`）。不兼容就停止并说明，不申请版本豁免。
2. **先查重。** 用 `plugin_manager` 的 `list_bundles` 检查 `dsh-hitbox`，注意分页。也检查是否已有名为 DSH-Hitbox 的旧版或自制版。已启用同版则直接验证；发现旧版、停用版或冲突要先问用户，不要重复安装或擅自删除。
3. **解压并核对。** 检查 ZIP 中没有绝对路径、父目录跳转或符号链接。解压到目标主机上用户认可的长期目录，不用临时文件夹，不覆盖已有文件。安装根目录是同时含 `package.json`、`cordis.patch.yml`、`index.js` 和预构建 `client.js` 的那一层。包名应为 `dsh-hitbox`，补丁只插入 `dsh-hitbox:hitbox`。可先审查源码，有 Node.js 时可在包根目录运行 `node check.mjs`（仅模拟，非必需）。
4. **安装。** 用 `plugin_manager` 调用 `{"action":"install_bundle","target":"<替换成上述包根目录的绝对路径>"}`。遵循平台的用户确认流程。如无此工具，请让用户在「插件 → 添加插件」选择该目录。不要把 ZIP 路径、GitHub 链接或 npm 名称当成本地目录，不直接改配置。安装会链接此目录，必须保留。
5. **验证。** 检查返回的 `application`、`warnings` 和 `nextStep`。未应用就如实说明下一步。连接网页后用 `cordis_inspect` 的 Client `Slots.listSubTree`，参数 `{"root":"conversation.input.dock"}`，确认 `dsh-hitbox:hitbox` 已激活。必要时提示刷新。若只看到输入框右上沿的橙点，表示已收起，可点橙点展开。确认五键顺序 `OK!!! → SWARM!!! → REPORT!!! → PARDON??? → HANDOFF!!!` 后恢复原来的收展状态。**不要点击五枚漫画键，点击会真的发送消息。** 报告版本、安装位置、验证结果与未验证项。
6. **卸载。** 用户要求时从插件管理移除 DSH Hitbox。保留文件，除非用户另行要求清理。

## English

If only an orange dot is visible at the top-right of the composer, Hitbox is folded, not missing. Only the dot is safe to click during verification. Any of the five boxes really sends a message. Restore the original folded state afterwards.

Only install on explicit request. Check `Runtime.getVersion`, the manifest compatibility range and all pages of `plugin_manager.list_bundles` for duplicates, including custom copies. Never bypass a version or permission check. Extract safely into a permanent, user-approved folder on the **DSH host**. Inspect the files, then use `plugin_manager` with `action: install_bundle` and the absolute path of the folder containing `package.json` as `target`. No npm install or build is needed. If the tool is unavailable, use **Plugins → Add plugin**. Do not edit the profile by hand. Keep the linked folder. Check the application result and warnings, then verify `dsh-hitbox:hitbox` in `conversation.input.dock` and inspect the five buttons without clicking. Report what was verified. Remove via Plugins before deleting any linked files.

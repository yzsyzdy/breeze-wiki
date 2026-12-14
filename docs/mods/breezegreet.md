# BreezeGreet

BreezeGreet 是 Minecraft 26.3 的 Fabric 服务端模组。玩家加入后可以收到聊天欢迎语、屏幕标题和提示音。服务器也可以按顺序轮播公告，无人在线时暂停广播计时。原版客户端可以直接接收这些消息。

## 管理命令

以下命令需要权限等级 2（OP / Gamemaster）。

| 指令 | 作用 |
| --- | --- |
| `/breezegreet` 或 `/breezegreet menu` | 打开箱子菜单 |
| `/breezegreet test` | 给自己发送入服欢迎 |
| `/breezegreet broadcast` | 立即广播下一条 |
| `/breezegreet interval <秒数>` | 设置广播间隔，范围为 5～86400 秒 |
| `/breezegreet reload` | 重载配置 |

管理员可以在箱子菜单中分别开关欢迎消息、标题、提示音和广播。配置文件为 `config/breezegreet.json`。消息支持用 `%player%` 插入玩家名、用 `&` 颜色码设置样式，以及添加可点击的网页链接。

## 部署文件

`breezegreet-1.0.0.jar`

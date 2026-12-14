# Initial Spawn

Initial Spawn 是 Minecraft Java 版 26.3 的 Fabric 服务端模组。配置统一落点后，玩家每次进服都会先到指定位置，之后可以用快捷键回到上次下线的地方。原版客户端即可使用。

## 返回上次下线的位置

按住**蹲下键**，再按一次**交换主手与副手**键，默认组合为 **Shift + F**。角色会回到上次退出时的维度、坐标和朝向。首次进服时会收到无下线记录的提示。单按副手键仍可交换物品。

## 设置进服落点

拥有 `/setworldspawn` 权限的管理员可站在目标位置，执行 `/initialspawn set`，记录当前维度、坐标和朝向。也可用 `/initialspawn set <x> <y> <z>` 指定坐标。执行 `/initialspawn clear` 恢复原版的进服位置。

## 部署文件

`initial-spawn-1.0.3.jar`

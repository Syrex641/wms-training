# WMS 仓储管理系统 · 库位与入库

本仓库维护个人负责的库位管理、入库状态流及上架联调代码。库存出库、拣货物流由其他成员在各自仓库维护。

基于 [JeecgBoot 后端](https://gitee.com/xingchenwmsv1/xincheng-wms-java-course) 和 [Vue 3 前端](https://gitee.com/xingchenwmsv1/xingchen-wms-vue-course) 开发。

## 环境检查

在 WMS-A 目录中执行 `node setup.mjs --clone` 拉取课程基线，已有目录会保留。执行 `node setup.mjs` 可单独检查工具和工程结构。

在仓库根目录使用 JDK 17 或更高版本执行 `java WMS-A/InboundCheck.java --test` 校验库位编码。去掉 `--test` 可检查本机 MySQL、Redis 和后端端口。TCP 可达不代表业务联调成功。

## 验收样例

库位 A01-02-03 接收入库单中的 SKU-001 共 10 件。首次确认上架后库存增加 10 件，重复确认同一明细不得再次增加库存。

## 后端增量

在课程后端基线 `4c9b88f` 的干净副本中应用商品、仓储、入库模块和 Maven 依赖调整。从本仓库根目录执行以下命令。已有相同改动的副本无需重复应用。

```sh
git -C WMS-A/backend apply --check ../backend-344001e.patch
git -C WMS-A/backend apply ../backend-344001e.patch
```

数据库连接和本机服务配置需单独设置。

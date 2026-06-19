# AI Gift Box

一个简单的 AI 礼盒 MVP：用户输入送礼需求，系统从固定商品库里生成 3 个结构化礼盒方案，用户选择其中一个后进入模拟 Shopify 下单链路，并生成收礼人 Gift Link 和基础 relationship memory。

这个产品不是普通货架电商。用户不需要自己筛商品，而是输入送礼 context；AI 的职责是把关系、场景、喜好和预算转成可购买、可解释的礼盒组合。

## 产品主路径

1. 用户打开 `/`，输入送礼人、收礼人关系、送礼场景、喜好、预算和自由文本 context。
2. `POST /api/generate-plans` 生成 3 个礼盒方案。
3. 用户在 `/plans/[sessionId]` 比较方案。
4. 用户选择一个礼盒。
5. `POST /api/select-plan` 生成：
   - 模拟 Shopify checkout 链接
   - 收礼人 Gift Link
   - relationship memory 记录
6. 收礼人打开 `/gift/[giftId]`，看到祝福语、礼盒内容，并模拟填写收货信息。

## 核心能力

- 生成 3 个可购买、可解释的礼盒方案
- 只从本地商品库选品，避免 AI 编造商品
- 支持 OpenAI 模式和本地 fallback 模式双轨运行
- 选择礼盒后生成 mock checkout 和收礼人 Gift Link
- 记录 relationship memory，后续生成时尽量避开重复商品
- 支持编辑祝福语、包装备注、收礼人偏好和 mock webhook 状态流转

## 技术选型

- Next.js App Router 15.3.4
- React 19
- TypeScript
- Tailwind CSS
- OpenAI Node SDK
- `.local-data/gift-box-db.json` 本地 JSON demo 存储

## 运行要求

- Node.js `>= 18.18.0`
- 推荐 Node.js `22.x`
- npm

检查版本：

```bash
node -v
npm -v
```

如果需要用 `nvm` 安装或切换 Node：

```bash
nvm install 22
nvm use 22
nvm alias default 22
```

国内网络如需切换 npm 镜像：

```bash
npm config set registry https://registry.npmmirror.com
```

## 本地开发

1. 安装依赖

```bash
npm install
```

2. 按需配置环境变量

```bash
cp .env.example .env.local
```

3. 启动开发服务器

```bash
npm run dev
```

4. 打开页面

```text
http://localhost:3000
```

## 环境变量配置

`.env.local` 中可配置：

```bash
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

说明：

- 不配置 `OPENAI_API_KEY` 时，系统会自动使用本地 fallback planner
- 配置了 `OPENAI_API_KEY` 后，优先调用 OpenAI 生成更个性化的方案
- OpenAI 调用失败时也会自动降级到 fallback planner
- 两种模式都保证只从商品库选择，不会编造商品

## 商品库设计

商品库在 `lib/catalog.ts`，包含 65 个 mock 商品。

每个商品包含：

- `id`
- `name`
- `imageUrl`
- `costUsd`
- `suggestedPriceUsd`
- `tags`
- `occasions`

商品标签和适合场景都使用中文，方便 AI 和 fallback planner 理解“可爱、温暖、手工感、搬新家”等送礼信号。商品库由核心商品和扩展 mock 商品组成；运行时每个商品都有完整的名称、图片、成本、建议售价、标签和场景。

## AI 如何生成方案

AI 不是自由聊天，而是结构化决策生成器。

`POST /api/generate-plans` 会先读取相关 relationship memory，再把以下内容传给模型：

- 用户送礼需求
- 历史送礼记录中的收礼对象、历史 context、已送 product ids 和下次建议
- 完整商品库 id 和商品元数据
- 严格 JSON 输出格式
- 明确规则：只能使用商品库里的 product id，不能编造商品

服务端会再次校验模型输出：

- 必须正好 3 个方案
- 每个方案 3 到 5 个商品
- 每个 product id 必须存在于商品库
- 不允许三个方案商品组合完全重复
- 成本从商品库重新计算，不相信模型编造的成本
- 优先避开 relationship memory 中已经送过的商品

所以 AI 可以负责组合、解释、利用历史偏好和避免重复推荐，但商品事实由商品库决定。

## 主要业务流程

1. 用户在 `/` 填写送礼需求
2. `POST /api/generate-plans` 生成 3 个礼盒方案
3. 用户在 `/plans/[sessionId]` 对比和选择方案
4. `POST /api/select-plan` 创建 gift record、Gift Link 和 relationship memory
5. 用户进入 `/checkout/mock` 模拟下单流程
6. 收礼人打开 `/gift/[giftId]` 查看礼盒并补充偏好
7. `/memory` 页面查看历史送礼记录

## Shopify 链路

当前版本使用 mock checkout：

```text
/checkout/mock?giftId=...
```

正式接 Shopify 时，`POST /api/select-plan` 应该：

1. 将选中的礼盒方案映射到 Shopify bundle 商品或 variant。
2. 调用 Shopify Storefront API `cartCreate`。
3. 添加礼盒商品或组合商品，并写入 `giftId`、祝福语、包装风格、商品 id 等 attributes。
4. 读取 Shopify 返回的 `checkoutUrl`。
5. 前端跳转到真实 Shopify checkout。

本 demo 不包含真实支付、库存、税费、物流、订单回调和履约。

## Relationship Memory 为什么有价值

送礼不是一次性订单，而是关系上下文的延续。

当前 demo 在用户选择礼盒后记录：

- 收礼对象
- 用户输入 context
- 选择了哪个礼盒
- 这次送了哪些商品
- 创建时间
- 模拟下次提醒
- 模拟下次建议

这些数据以后可以用于避免重复推荐、保留偏好信号、提醒用户在合适时间再次送礼。

当前版本已经把这些 memory 接入生成链路：有 OpenAI key 时会把 memory 放入 prompt；没有 key 时 fallback planner 也会对历史已送商品降权，并在推荐理由中说明是否参考了历史记录。

## API 一览

- `POST /api/generate-plans`：生成礼盒方案
- `POST /api/regenerate-plans`：基于同一意图重新生成方案
- `POST /api/select-plan`：选择礼盒方案并创建 Gift Link
- `POST /api/update-gift`：更新祝福语和包装备注
- `POST /api/recipient-preferences`：保存收礼人偏好
- `POST /api/shopify-webhook/mock`：模拟支付和履约事件

## 数据存储

项目默认不依赖 MySQL、Redis 或外部数据库，数据写入：

```text
.local-data/gift-box-db.json
```

包含三类数据：

- `sessions`：礼盒生成会话
- `gifts`：已选择的礼盒记录
- `memories`：relationship memory

部署时需要注意：

- 项目目录必须可写
- 单机部署最合适
- 如果重装或迁移服务器，记得备份 `.local-data`

## 二期 demo 能力

当前版本已补充：

- 重新生成方案：在方案页点击“重新生成方案”，仍然只从商品库选择，并继续使用 relationship memory
- 根据历史避免重复：OpenAI prompt 和 fallback planner 都会读取历史已送 product ids；fallback 会强降权历史商品
- 编辑祝福语和包装备注：在模拟 Shopify 下单页保存，Gift Link 会同步更新
- 收礼人偏好授权：在 Gift Link 页面模拟收礼人授权补充偏好，写回 gift record 和 relationship memory
- 模拟 Shopify webhook：在模拟下单页点击“模拟支付成功”或“模拟履约完成”，订单状态会写回 gift record

查看页面：

```text
/memory
```

## 验证方式

### 自动验证

```bash
chmod +x verify.sh
./verify.sh
```

### 类型检查

```bash
npm run typecheck
```

### 手动检查重点

- 首页是否能正常提交送礼需求
- 是否能生成 3 个不同的方案
- 是否能选择方案并跳到 mock checkout
- Gift Link 页面是否能正常打开
- `/memory` 页面是否能看到历史记录

## 项目结构

```text
app/                  Next.js 页面和 API
components/           前端组件
lib/                  商品库、规划器、memory、存储逻辑
.local-data/          本地 JSON 数据目录（运行后生成）
.env.example          环境变量示例
verify.sh             自动化验证脚本
README.md             项目主文档
```

## 当前实现边界

当前版本仍然是 demo / MVP，以下能力为 mock 或未接入真实服务：

- 本地 JSON 存储
- Shopify checkout
- Shopify webhook 签名校验
- 收礼人领取表单
- 商品库存和采购
- 支付、税费、物流、履约
- 用户登录和权限体系
- 定时提醒



### 项目为什么在没配 OpenAI Key 时也能运行？

因为项目内置了 fallback planner，会在缺少 `OPENAI_API_KEY` 或 OpenAI 调用失败时自动接管生成逻辑。

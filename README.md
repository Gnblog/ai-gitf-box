# AI Gift Box

一个简单的 AI 礼盒 MVP：用户输入送礼需求，系统从固定商品库里生成 3 个结构化礼盒方案，用户选择其中一个后进入模拟 Shopify 下单链路，并生成收礼人 Gift Link 和基础关系记忆。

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

## 技术选型

- Next.js App Router (15.3.4)
- TypeScript
- Tailwind CSS
- OpenAI 兼容 SDK 调用
- `.local-data/gift-box-db.json` 本地 JSON demo 存储

## 环境要求

**Node.js 版本**: >= 18.18.0（推荐使用 v22.22.1）

检查版本：
```bash
node --version
```

如果版本低于 18.18.0，使用 nvm 切换：
```bash
nvm use 22
# 或者
export PATH="/Users/guolei/.nvm/versions/node/v22.22.1/bin:$PATH"
```

## 运行方式

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## 环境变量配置（可选）

复制示例配置：
```bash
cp .env.example .env.local
```

编辑 `.env.local`，配置 OpenAI API Key（可选）：

```bash
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

**说明**：
- 如果没有配置 `OPENAI_API_KEY`，系统会自动使用本地 Fallback Planner
- Fallback Planner 使用智能算法生成方案，保证 demo 100% 可运行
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

商品标签和适合场景都使用中文，方便 AI 和 fallback planner 理解“可爱、温暖、手工感、搬新家”等送礼信号。商品库由 15 个核心商品和 50 个扩展 mock 商品组成；运行时每个商品都有完整的名称、图片、成本、建议售价、标签和场景。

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

## 二期 demo 能力

当前版本已补充：

- 重新生成方案：在方案页点击“重新生成方案”，仍然只从商品库选择，并继续使用 relationship memory。
- 根据历史避免重复：OpenAI prompt 和 fallback planner 都会读取历史已送 product ids；fallback 会强降权历史商品。
- 编辑祝福语和包装备注：在模拟 Shopify 下单页保存，Gift Link 会同步更新。
- 收礼人偏好授权：在 Gift Link 页面模拟收礼人授权补充偏好，写回 gift record 和 relationship memory。
- 模拟 Shopify webhook：在模拟下单页点击“模拟支付成功”或“模拟履约完成”，订单状态会写回 gift record。

查看页面：

```text
/memory
```

## 哪些地方是 mock

- 本地 JSON 存储
- Shopify checkout
- Shopify webhook 签名校验
- 收礼人领取表单
- 商品库存和采购
- 订单履约
- 定时提醒
- 用户登录和权限

## 验证状态

✅ **项目验证完成** (2026-06-19)

所有核心功能和二期功能已验证通过。详见：[VERIFICATION_REPORT.md](VERIFICATION_REPORT.md)

**验证内容**：
- ✅ 生成礼盒方案 API（Fallback 和 OpenAI 模式）
- ✅ 选择方案并创建 Gift Link
- ✅ 编辑祝福语和包装备注
- ✅ 收礼人偏好授权
- ✅ 模拟 Shopify Webhook
- ✅ 重新生成方案（避免历史重复）
- ✅ Relationship Memory 系统
- ✅ 数据存储完整性
- ✅ TypeScript 类型检查
- ✅ 商品库防编造机制

**快速验证**：
```bash
# 运行自动化验证脚本
./verify.sh
```

## 如果继续做 2 周

我会优先补：

1. ✅ ~~用户编辑祝福语和包装备注~~ (已完成)
2. ✅ ~~用户重新生成方案，但仍限制在商品库内~~ (已完成)
3. ✅ ~~根据历史记录避免重复推荐~~ (已完成)
4. ✅ ~~模拟 Shopify webhook，把订单状态写回 gift record~~ (已完成)
5. ✅ ~~模拟用户授权系统，让收礼人补充偏好~~ (已完成)
6. Share Center：copy link / email / SMS / social message 预览
7. Admin / debug 页面：展示商品库、成本、毛利、prompt 和模型 JSON
8. OpenAI 调用增强：重试逻辑、超时配置、错误日志
9. API Rate Limiting：防止滥用
10. 真实 Shopify 集成：Storefront API + Webhook 签名验证

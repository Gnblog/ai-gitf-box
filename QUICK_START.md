# AI Gift Box - 快速开始指南

## 1. 环境检查

### 检查 Node.js 版本

```bash
node --version
```

**要求**: >= 18.18.0（推荐 v22.22.1）

如果版本不符合，使用 nvm 切换：

```bash
# 查看可用版本
nvm ls

# 切换到 v22
nvm use 22

# 或者手动设置路径
export PATH="/Users/guolei/.nvm/versions/node/v22.22.1/bin:$PATH"
```

## 2. 安装依赖

```bash
npm install
```

## 3. 配置环境变量（可选）

### 使用 Fallback 模式（推荐新手）

无需配置，直接启动即可。系统会使用本地智能算法生成礼盒方案。

### 使用 OpenAI 模式（需要 API Key）

```bash
# 复制示例配置
cp .env.example .env.local

# 编辑 .env.local
echo "OPENAI_API_KEY=sk-your-api-key-here" > .env.local
```

## 4. 启动开发服务器

```bash
npm run dev
```

服务器启动后，访问：**http://localhost:3000**

## 5. 测试核心功能

### 5.1 生成礼盒方案

1. 打开 http://localhost:3000
2. 填写表单：
   - 送礼人姓名：测试用户
   - 收礼人关系：好朋友
   - 送礼场景：搬新家
   - 喜好描述：喜欢温暖、可爱、手工感的东西
   - 预算：49 美元
   - 详细描述：她最近刚搬新家，性格温柔
3. 点击"生成礼盒方案"
4. 系统会生成 3 个不同的礼盒方案

### 5.2 选择方案

1. 在方案页面查看 3 个礼盒方案
2. 点击"选择这个礼盒"
3. 系统会跳转到 Mock Checkout 页面

### 5.3 编辑祝福语

1. 在 Checkout 页面，点击"编辑祝福语和包装"
2. 修改祝福语和包装备注
3. 保存后，Gift Link 会实时同步

### 5.4 模拟支付流程

1. 在 Checkout 页面，点击"模拟支付成功"
2. 订单状态会更新为 `paid`
3. 点击"模拟履约完成"
4. 订单状态会更新为 `fulfilled`

### 5.5 查看 Gift Link

1. 在 Checkout 页面，点击"查看 Gift Link"
2. 以收礼人视角查看礼盒
3. **注意**：成本价格对收礼人完全隐藏

### 5.6 收礼人补充偏好

1. 在 Gift Link 页面，点击"补充你的偏好"
2. 填写喜好风格、避雷、收货备注
3. 保存后，偏好会写入 Relationship Memory
4. 未来生成方案时会参考这些偏好

### 5.7 查看历史记忆

1. 访问 http://localhost:3000/memory
2. 查看所有送礼历史
3. 每条记录包含：
   - 收礼对象
   - 已送商品
   - 下次提醒
   - 下次建议

### 5.8 重新生成方案

1. 回到方案页面
2. 点击"重新生成方案"
3. 系统会生成新方案，并避开历史已送商品

## 6. API 测试（开发者）

### 生成礼盒方案

```bash
curl -X POST http://localhost:3000/api/generate-plans \
  -H "Content-Type: application/json" \
  -d '{
    "senderName": "测试",
    "relationship": "好朋友",
    "occasion": "生日",
    "preferences": "温暖",
    "budgetUsd": 50,
    "context": "喜欢居家用品"
  }' | jq '.'
```

### 选择方案

```bash
# 替换 {sessionId} 和 {planId}
curl -X POST http://localhost:3000/api/select-plan \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session_xxx",
    "planId": "plan-1"
  }' | jq '.'
```

### 更新祝福语

```bash
# 替换 {giftId}
curl -X POST http://localhost:3000/api/update-gift \
  -H "Content-Type: application/json" \
  -d '{
    "giftId": "gift_xxx",
    "blessing": "生日快乐！",
    "packagingStyle": "温暖米色"
  }' | jq '.'
```

### 收礼人偏好

```bash
# 替换 {giftId}
curl -X POST http://localhost:3000/api/recipient-preferences \
  -H "Content-Type: application/json" \
  -d '{
    "giftId": "gift_xxx",
    "favoriteStyles": "简约、自然",
    "dislikes": "花哨",
    "deliveryNote": "周末"
  }' | jq '.'
```

### 模拟 Webhook

```bash
# 支付成功
curl -X POST http://localhost:3000/api/shopify-webhook/mock \
  -H "Content-Type: application/json" \
  -d '{
    "giftId": "gift_xxx",
    "event": "checkout_paid"
  }' | jq '.'

# 履约完成
curl -X POST http://localhost:3000/api/shopify-webhook/mock \
  -H "Content-Type: application/json" \
  -d '{
    "giftId": "gift_xxx",
    "event": "order_fulfilled"
  }' | jq '.'
```

## 7. 运行验证脚本

```bash
# 自动化测试所有功能
chmod +x verify.sh
./verify.sh
```

脚本会测试：
- ✓ 生成 3 个礼盒方案
- ✓ 选择方案并创建 Gift Link
- ✓ 更新祝福语
- ✓ 收礼人偏好授权
- ✓ Shopify Webhook 模拟
- ✓ 重新生成方案（避免重复）
- ✓ 数据存储验证

## 8. 查看数据库

```bash
# 格式化查看数据库
cat .local-data/gift-box-db.json | jq '.'

# 查看会话数量
cat .local-data/gift-box-db.json | jq '.sessions | length'

# 查看礼物记录
cat .local-data/gift-box-db.json | jq '.gifts'

# 查看记忆记录
cat .local-data/gift-box-db.json | jq '.memories'
```

## 9. TypeScript 类型检查

```bash
npm run typecheck
```

## 10. 常见问题

### Q: 开发服务器启动失败，提示 Node.js 版本不符合

**A**: Next.js 15.3.4 要求 Node.js >= 18.18.0。使用 nvm 切换版本：

```bash
nvm use 22
# 或者
export PATH="/Users/guolei/.nvm/versions/node/v22.22.1/bin:$PATH"
```

### Q: 生成的方案不够个性化

**A**: 当前使用 Fallback 模式。配置 OpenAI API Key 可以获得更个性化的方案：

```bash
echo "OPENAI_API_KEY=sk-your-key" > .env.local
```

### Q: 如何清空数据库重新测试

**A**: 删除数据库文件即可：

```bash
rm -rf .local-data
# 下次启动时会自动创建
```

### Q: API 返回 404 错误

**A**: 检查：
1. 开发服务器是否正常运行
2. Session ID 或 Gift ID 是否正确
3. 数据库文件是否存在

### Q: 商品库在哪里

**A**: 商品库定义在 `lib/catalog.ts`，包含 65 件商品。

### Q: 如何添加新商品

**A**: 编辑 `lib/catalog.ts`，在 `products` 数组中添加新商品对象：

```typescript
{
  id: "your-product-id",
  name: "商品名称",
  imageUrl: "https://images.unsplash.com/...",
  costUsd: 5.0,
  suggestedPriceUsd: 12,
  tags: ["温暖", "可爱"],
  occasions: ["生日", "节日"]
}
```

## 11. 项目结构

```
gift-box/
├── app/                      # Next.js App Router 页面
│   ├── page.tsx             # 首页（输入表单）
│   ├── plans/[sessionId]/   # 方案展示页
│   ├── checkout/mock/       # Mock Checkout
│   ├── gift/[giftId]/       # Gift Link
│   ├── memory/              # 历史记忆页
│   └── api/                 # API 端点
│       ├── generate-plans/
│       ├── select-plan/
│       ├── update-gift/
│       ├── recipient-preferences/
│       └── shopify-webhook/mock/
├── components/              # 可复用组件
├── lib/                     # 核心逻辑
│   ├── types.ts            # TypeScript 类型定义
│   ├── catalog.ts          # 商品库（65 件商品）
│   ├── planner.ts          # AI 生成器（OpenAI + Fallback）
│   ├── store.ts            # 数据存储操作
│   └── memory.ts           # Memory 系统
├── .local-data/            # 本地数据存储
│   └── gift-box-db.json    # 数据库文件
├── .env.example            # 环境变量示例
└── verify.sh               # 自动化验证脚本
```

## 12. 下一步

- 📖 阅读 [README.md](README.md) 了解项目详情
- 📊 查看 [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md) 了解验证结果
- 🎨 自定义商品库 (`lib/catalog.ts`)
- 🤖 配置 OpenAI API Key 体验 AI 生成
- 🚀 部署到 Vercel 或其他平台

---

**快速开始完成！** 🎉

如有问题，请参考：
- [README.md](README.md)
- [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md)

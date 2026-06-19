import type { Product } from "./types";

const imagePool = [
  "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80"
];

const coreProducts: Product[] = [
  {
    id: "ceramic-moon-mug",
    name: "月光陶瓷马克杯",
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
    costUsd: 6.8,
    suggestedPriceUsd: 14,
    tags: ["温暖", "家居", "可爱", "厨房", "舒适"],
    occasions: ["搬新家", "生日", "感谢"]
  },
  {
    id: "hand-poured-candle",
    name: "手工香草雪松蜡烛",
    imageUrl: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
    costUsd: 7.5,
    suggestedPriceUsd: 16,
    tags: ["温暖", "家居", "香氛", "疗愈", "舒适"],
    occasions: ["搬新家", "节日", "感谢"]
  },
  {
    id: "felt-flower-coaster",
    name: "毛毡小花杯垫组",
    imageUrl: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",
    costUsd: 5.2,
    suggestedPriceUsd: 12,
    tags: ["手工感", "可爱", "家居", "装饰", "柔软"],
    occasions: ["搬新家", "朋友", "生日"]
  },
  {
    id: "knit-lavender-sachet",
    name: "针织薰衣草香囊",
    imageUrl: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=900&q=80",
    costUsd: 4.4,
    suggestedPriceUsd: 9,
    tags: ["手工感", "温暖", "疗愈", "家居", "香氛"],
    occasions: ["搬新家", "关怀", "节日"]
  },
  {
    id: "mini-plant-kit",
    name: "窗台香草种植小套装",
    imageUrl: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80",
    costUsd: 6.1,
    suggestedPriceUsd: 13,
    tags: ["家居", "绿色", "清新", "动手", "舒适"],
    occasions: ["搬新家", "乔迁", "祝贺"]
  },
  {
    id: "cat-sticky-notes",
    name: "猫咪午睡便利贴",
    imageUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80",
    costUsd: 2.9,
    suggestedPriceUsd: 7,
    tags: ["可爱", "文具", "俏皮", "书桌", "朋友"],
    occasions: ["生日", "学习", "朋友"]
  },
  {
    id: "linen-journal",
    name: "亚麻封面感谢日记本",
    imageUrl: "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?auto=format&fit=crop&w=900&q=80",
    costUsd: 6.6,
    suggestedPriceUsd: 15,
    tags: ["文具", "温暖", "记录", "疗愈", "平静"],
    occasions: ["生日", "关怀", "新年"]
  },
  {
    id: "washi-tape-duo",
    name: "暖色图案和纸胶带组",
    imageUrl: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
    costUsd: 2.7,
    suggestedPriceUsd: 6,
    tags: ["手工感", "文具", "可爱", "手作", "创意"],
    occasions: ["生日", "朋友", "学习"]
  },
  {
    id: "honey-tea-tin",
    name: "蜂蜜洋甘菊茶罐",
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80",
    costUsd: 4.8,
    suggestedPriceUsd: 11,
    tags: ["温暖", "舒适", "疗愈", "食品", "夜晚"],
    occasions: ["搬新家", "关怀", "节日"]
  },
  {
    id: "shortbread-bites",
    name: "迷你黄油曲奇",
    imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
    costUsd: 4.6,
    suggestedPriceUsd: 10,
    tags: ["食品", "甜点", "舒适", "分享", "可爱"],
    occasions: ["生日", "感谢", "搬新家"]
  },
  {
    id: "embroidered-keychain",
    name: "刺绣小房子钥匙扣",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80",
    costUsd: 3.9,
    suggestedPriceUsd: 9,
    tags: ["手工感", "新家", "可爱", "配饰", "纪念"],
    occasions: ["搬新家", "朋友", "祝贺"]
  },
  {
    id: "soft-cloud-socks",
    name: "云朵感居家袜",
    imageUrl: "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=900&q=80",
    costUsd: 5.7,
    suggestedPriceUsd: 12,
    tags: ["温暖", "疗愈", "舒适", "柔软", "放松"],
    occasions: ["关怀", "节日", "生日"]
  },
  {
    id: "tiny-frame-print",
    name: "小幅暖阳装饰画",
    imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
    costUsd: 5.9,
    suggestedPriceUsd: 13,
    tags: ["装饰", "家居", "温暖", "艺术", "简洁"],
    occasions: ["搬新家", "祝贺", "感谢"]
  },
  {
    id: "bath-soak-pouch",
    name: "燕麦奶泡澡包",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    costUsd: 5.4,
    suggestedPriceUsd: 12,
    tags: ["疗愈", "温暖", "平静", "放松", "舒适"],
    occasions: ["关怀", "生日", "节日"]
  },
  {
    id: "recipe-card-set",
    name: "手写风食谱卡片组",
    imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
    costUsd: 3.5,
    suggestedPriceUsd: 8,
    tags: ["家居", "厨房", "文具", "手工感", "温暖"],
    occasions: ["搬新家", "家人", "感谢"]
  }
];

const additionalProductSeeds: Array<Omit<Product, "imageUrl">> = [
  { id: "warm-ceramic-spoon", name: "暖釉陶瓷小勺", costUsd: 2.8, suggestedPriceUsd: 7, tags: ["厨房", "家居", "温暖", "手工感"], occasions: ["搬新家", "感谢", "家人"] },
  { id: "linen-table-runner", name: "亚麻餐桌小旗", costUsd: 7.2, suggestedPriceUsd: 16, tags: ["家居", "装饰", "温暖", "简洁"], occasions: ["搬新家", "乔迁", "节日"] },
  { id: "mini-wood-tray", name: "迷你原木托盘", costUsd: 6.4, suggestedPriceUsd: 15, tags: ["家居", "厨房", "自然", "实用"], occasions: ["搬新家", "感谢", "祝贺"] },
  { id: "cotton-dishcloth-set", name: "棉质厨房巾组", costUsd: 4.2, suggestedPriceUsd: 10, tags: ["厨房", "实用", "家居", "温暖"], occasions: ["搬新家", "家人", "感谢"] },
  { id: "flower-matchbox", name: "小花火柴盒", costUsd: 2.1, suggestedPriceUsd: 5, tags: ["可爱", "香氛", "装饰", "手工感"], occasions: ["搬新家", "节日", "朋友"] },
  { id: "tiny-glass-vase", name: "透明小花瓶", costUsd: 5.6, suggestedPriceUsd: 13, tags: ["装饰", "家居", "清新", "温暖"], occasions: ["搬新家", "生日", "祝贺"] },
  { id: "pressed-flower-card", name: "压花祝福卡", costUsd: 2.4, suggestedPriceUsd: 6, tags: ["手工感", "文具", "温暖", "纪念"], occasions: ["生日", "感谢", "朋友"] },
  { id: "milk-glass-cup", name: "奶白玻璃杯", costUsd: 5.9, suggestedPriceUsd: 13, tags: ["可爱", "厨房", "家居", "简洁"], occasions: ["搬新家", "生日", "感谢"] },
  { id: "toast-plate", name: "吐司小盘子", costUsd: 4.7, suggestedPriceUsd: 11, tags: ["可爱", "厨房", "家居", "早餐"], occasions: ["搬新家", "朋友", "生日"] },
  { id: "strawberry-jam-jar", name: "草莓果酱小罐", costUsd: 4.9, suggestedPriceUsd: 11, tags: ["食品", "甜点", "可爱", "早餐"], occasions: ["生日", "感谢", "搬新家"] },
  { id: "cocoa-packet", name: "热可可冲饮包", costUsd: 3.3, suggestedPriceUsd: 8, tags: ["温暖", "食品", "舒适", "夜晚"], occasions: ["关怀", "节日", "朋友"] },
  { id: "tiny-honey-jar", name: "小熊蜂蜜罐", costUsd: 3.8, suggestedPriceUsd: 9, tags: ["食品", "可爱", "温暖", "早餐"], occasions: ["感谢", "搬新家", "生日"] },
  { id: "ceramic-incense-holder", name: "陶瓷线香座", costUsd: 4.6, suggestedPriceUsd: 11, tags: ["香氛", "家居", "平静", "装饰"], occasions: ["搬新家", "关怀", "节日"] },
  { id: "hinoki-room-spray", name: "桧木房间喷雾", costUsd: 7.8, suggestedPriceUsd: 18, tags: ["香氛", "家居", "疗愈", "清新"], occasions: ["搬新家", "关怀", "感谢"] },
  { id: "sleep-mask", name: "柔软睡眠眼罩", costUsd: 5.1, suggestedPriceUsd: 12, tags: ["疗愈", "柔软", "放松", "舒适"], occasions: ["关怀", "生日", "节日"] },
  { id: "hand-cream-mini", name: "迷你护手霜", costUsd: 4.1, suggestedPriceUsd: 10, tags: ["疗愈", "实用", "温暖", "随身"], occasions: ["生日", "感谢", "关怀"] },
  { id: "lip-balm-duo", name: "润唇膏双支装", costUsd: 3.7, suggestedPriceUsd: 9, tags: ["疗愈", "实用", "随身", "温暖"], occasions: ["关怀", "节日", "朋友"] },
  { id: "bath-bomb-star", name: "星星泡澡球", costUsd: 3.9, suggestedPriceUsd: 9, tags: ["疗愈", "可爱", "放松", "香氛"], occasions: ["生日", "关怀", "节日"] },
  { id: "mini-towel", name: "小熊刺绣方巾", costUsd: 4.8, suggestedPriceUsd: 11, tags: ["可爱", "实用", "柔软", "手工感"], occasions: ["生日", "感谢", "朋友"] },
  { id: "hair-claw", name: "奶油色发抓夹", costUsd: 3.2, suggestedPriceUsd: 8, tags: ["配饰", "可爱", "随身", "简洁"], occasions: ["生日", "朋友", "感谢"] },
  { id: "pearl-bracelet", name: "小珍珠手链", costUsd: 6.9, suggestedPriceUsd: 16, tags: ["配饰", "纪念", "温柔", "简洁"], occasions: ["生日", "祝贺", "朋友"] },
  { id: "canvas-mini-pouch", name: "帆布零钱小包", costUsd: 4.5, suggestedPriceUsd: 10, tags: ["实用", "随身", "手工感", "可爱"], occasions: ["生日", "朋友", "感谢"] },
  { id: "embroidered-patch", name: "刺绣小贴布", costUsd: 2.5, suggestedPriceUsd: 6, tags: ["手工感", "可爱", "配饰", "创意"], occasions: ["朋友", "生日", "学习"] },
  { id: "bookmark-flower", name: "金属小花书签", costUsd: 3.1, suggestedPriceUsd: 8, tags: ["文具", "纪念", "简洁", "温暖"], occasions: ["生日", "学习", "感谢"] },
  { id: "gel-pen-set", name: "奶油色中性笔组", costUsd: 3.8, suggestedPriceUsd: 9, tags: ["文具", "可爱", "实用", "书桌"], occasions: ["学习", "生日", "朋友"] },
  { id: "desk-calendar", name: "插画小台历", costUsd: 5.5, suggestedPriceUsd: 13, tags: ["文具", "书桌", "装饰", "可爱"], occasions: ["新年", "生日", "学习"] },
  { id: "memo-pad", name: "暖色备忘便签本", costUsd: 2.6, suggestedPriceUsd: 6, tags: ["文具", "实用", "温暖", "书桌"], occasions: ["学习", "感谢", "朋友"] },
  { id: "sticker-sheet", name: "小动物贴纸页", costUsd: 2.2, suggestedPriceUsd: 5, tags: ["可爱", "文具", "创意", "朋友"], occasions: ["生日", "学习", "朋友"] },
  { id: "mini-photo-frame", name: "迷你相片框", costUsd: 4.9, suggestedPriceUsd: 12, tags: ["纪念", "家居", "装饰", "温暖"], occasions: ["搬新家", "生日", "感谢"] },
  { id: "clay-magnet-set", name: "软陶冰箱贴组", costUsd: 4.3, suggestedPriceUsd: 10, tags: ["手工感", "可爱", "厨房", "装饰"], occasions: ["搬新家", "朋友", "感谢"] },
  { id: "linen-candle-mat", name: "亚麻蜡烛垫", costUsd: 3.4, suggestedPriceUsd: 8, tags: ["家居", "香氛", "温暖", "装饰"], occasions: ["搬新家", "节日", "感谢"] },
  { id: "ceramic-ring-dish", name: "陶瓷戒指小碟", costUsd: 4.2, suggestedPriceUsd: 10, tags: ["家居", "配饰", "可爱", "实用"], occasions: ["生日", "搬新家", "朋友"] },
  { id: "mini-puzzle", name: "周末迷你拼图", costUsd: 5.8, suggestedPriceUsd: 13, tags: ["放松", "可爱", "创意", "陪伴"], occasions: ["朋友", "生日", "关怀"] },
  { id: "tea-infuser", name: "小猫泡茶器", costUsd: 3.6, suggestedPriceUsd: 9, tags: ["可爱", "厨房", "茶", "实用"], occasions: ["搬新家", "朋友", "感谢"] },
  { id: "coffee-drip-bag", name: "挂耳咖啡三包装", costUsd: 4.7, suggestedPriceUsd: 11, tags: ["食品", "咖啡", "实用", "早晨"], occasions: ["感谢", "生日", "学习"] },
  { id: "granola-cup", name: "蜂蜜坚果麦片杯", costUsd: 4.4, suggestedPriceUsd: 10, tags: ["食品", "早餐", "健康", "温暖"], occasions: ["搬新家", "关怀", "感谢"] },
  { id: "tiny-chocolate", name: "手作巧克力小砖", costUsd: 4.9, suggestedPriceUsd: 11, tags: ["食品", "甜点", "手工感", "纪念"], occasions: ["生日", "感谢", "节日"] },
  { id: "flower-seed-envelope", name: "野花种子信封", costUsd: 2.4, suggestedPriceUsd: 6, tags: ["绿色", "家居", "清新", "祝福"], occasions: ["搬新家", "祝贺", "朋友"] },
  { id: "plant-marker-set", name: "木质植物标签组", costUsd: 2.9, suggestedPriceUsd: 7, tags: ["绿色", "家居", "手工感", "实用"], occasions: ["搬新家", "乔迁", "感谢"] },
  { id: "mini-watering-can", name: "迷你浇花壶", costUsd: 6.2, suggestedPriceUsd: 14, tags: ["绿色", "家居", "实用", "可爱"], occasions: ["搬新家", "祝贺", "朋友"] },
  { id: "aroma-stone", name: "小云朵扩香石", costUsd: 4.5, suggestedPriceUsd: 10, tags: ["香氛", "可爱", "家居", "疗愈"], occasions: ["搬新家", "关怀", "节日"] },
  { id: "wool-felt-ornament", name: "羊毛毡小挂件", costUsd: 4.1, suggestedPriceUsd: 10, tags: ["手工感", "可爱", "装饰", "纪念"], occasions: ["节日", "生日", "朋友"] },
  { id: "cotton-throw-mini", name: "迷你针织盖毯", costUsd: 9.5, suggestedPriceUsd: 22, tags: ["温暖", "家居", "柔软", "舒适"], occasions: ["搬新家", "关怀", "节日"] },
  { id: "room-sign-card", name: "新家门牌小卡", costUsd: 2.8, suggestedPriceUsd: 7, tags: ["新家", "手工感", "纪念", "装饰"], occasions: ["搬新家", "乔迁", "祝贺"] },
  { id: "tiny-led-candle", name: "暖光小夜灯蜡烛", costUsd: 5.2, suggestedPriceUsd: 12, tags: ["温暖", "家居", "夜晚", "装饰"], occasions: ["搬新家", "关怀", "节日"] },
  { id: "porcelain-chopstick-rest", name: "瓷质筷架组", costUsd: 4.8, suggestedPriceUsd: 11, tags: ["厨房", "家居", "实用", "简洁"], occasions: ["搬新家", "家人", "感谢"] },
  { id: "soup-spice-pack", name: "暖汤香料包", costUsd: 3.9, suggestedPriceUsd: 9, tags: ["食品", "温暖", "厨房", "关怀"], occasions: ["关怀", "搬新家", "节日"] },
  { id: "letterpress-card", name: "活版印刷祝福卡", costUsd: 3.2, suggestedPriceUsd: 8, tags: ["文具", "纪念", "手工感", "温暖"], occasions: ["生日", "感谢", "祝贺"] },
  { id: "mini-book-light", name: "夹式阅读小灯", costUsd: 6.8, suggestedPriceUsd: 15, tags: ["实用", "书桌", "夜晚", "关怀"], occasions: ["学习", "生日", "关怀"] },
  { id: "ceramic-soap-dish", name: "陶瓷香皂碟", costUsd: 4.6, suggestedPriceUsd: 11, tags: ["家居", "浴室", "实用", "简洁"], occasions: ["搬新家", "感谢", "关怀"] }
];

const additionalProducts: Product[] = additionalProductSeeds.map((product, index) => ({
  ...product,
  imageUrl: imagePool[index % imagePool.length]
}));

export const products: Product[] = [...coreProducts, ...additionalProducts];

export const productById = new Map(products.map((product) => [product.id, product]));

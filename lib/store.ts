import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { localizeGift, localizeMemory, localizeSession } from "./localize";
import type { GiftIntent, GiftPlan, GiftRecord, GiftSession, MemoryContext, RecipientPreferences, RelationshipMemory } from "./types";

type Database = {
  sessions: GiftSession[];
  gifts: GiftRecord[];
  memories: RelationshipMemory[];
};

const dataDir = path.join(process.cwd(), ".local-data");
const dbPath = path.join(dataDir, "gift-box-db.json");
let writeQueue = Promise.resolve();

export function createId(prefix: string) {
  const randomPart = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now().toString(36)}_${randomPart}`;
}

export async function saveSession(session: GiftSession) {
  await mutateDb((db) => {
    db.sessions = [session, ...db.sessions.filter((item) => item.id !== session.id)];
  });
}

export async function getSession(sessionId: string) {
  const db = await readDb();
  const session = db.sessions.find((item) => item.id === sessionId);
  return session ? localizeSession(session) : null;
}

export async function saveGift(gift: GiftRecord, memory: RelationshipMemory) {
  await mutateDb((db) => {
    db.gifts = [gift, ...db.gifts.filter((item) => item.id !== gift.id)];
    db.memories = [memory, ...db.memories.filter((item) => item.id !== memory.id)];
  });
}

export async function updateSessionPlans(sessionId: string, plans: GiftPlan[], source: GiftSession["source"], memoryUsed: number, fallbackReason?: string) {
  return mutateDb((db) => {
    const session = db.sessions.find((item) => item.id === sessionId);
    if (!session) {
      return null;
    }

    session.plans = plans;
    session.source = source;
    session.memoryUsed = memoryUsed;
    session.fallbackReason = source === "fallback" ? fallbackReason : undefined;
    return localizeSession(session);
  });
}

export async function updateGiftPlanText(giftId: string, blessing: string, packagingStyle: string) {
  return mutateDb((db) => {
    const gift = db.gifts.find((item) => item.id === giftId);
    if (!gift) {
      return null;
    }

    gift.selectedPlan = {
      ...gift.selectedPlan,
      blessing,
      packagingStyle
    };
    return localizeGift(gift);
  });
}

export async function updateGiftRecipientPreferences(giftId: string, preferences: RecipientPreferences) {
  return mutateDb((db) => {
    const gift = db.gifts.find((item) => item.id === giftId);
    if (!gift) {
      return null;
    }

    gift.recipientPreferences = preferences;
    gift.recipientAuthorizedAt = new Date().toISOString();

    const memory = db.memories.find((item) => item.selectedPlanId === gift.selectedPlan.id && item.productIds.join(",") === gift.selectedPlan.productIds.join(","));
    if (memory) {
      memory.context = `${memory.context}\n收礼人补充偏好：喜欢 ${preferences.favoriteStyles || "未填写"}；不喜欢 ${preferences.dislikes || "未填写"}；收货备注 ${preferences.deliveryNote || "无"}。`;
      memory.nextSuggestion = `下次推荐时结合收礼人授权偏好：喜欢 ${preferences.favoriteStyles || "未填写"}，避开 ${preferences.dislikes || "未填写"}。`;
    }

    return localizeGift(gift);
  });
}

export async function updateGiftOrderStatus(giftId: string, status: NonNullable<GiftRecord["orderStatus"]>) {
  return mutateDb((db) => {
    const gift = db.gifts.find((item) => item.id === giftId);
    if (!gift) {
      return null;
    }

    gift.orderStatus = status;
    if (status === "paid") {
      gift.paidAt = new Date().toISOString();
    }
    if (status === "fulfilled") {
      gift.fulfilledAt = new Date().toISOString();
    }

    return localizeGift(gift);
  });
}

export async function getGift(giftId: string) {
  const db = await readDb();
  const gift = db.gifts.find((item) => item.id === giftId);
  return gift ? localizeGift(gift) : null;
}

export async function listMemories() {
  const db = await readDb();
  return db.memories.map(localizeMemory);
}

export async function findRelevantMemories(intent: GiftIntent): Promise<MemoryContext[]> {
  const memories = await listMemories();
  const relationship = intent.relationship.toLowerCase();
  const context = `${intent.relationship} ${intent.occasion} ${intent.preferences} ${intent.context}`.toLowerCase();

  return memories
    .map((memory) => ({
      memory,
      score: scoreMemory(memory, relationship, context)
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.memory.createdAt).getTime() - new Date(a.memory.createdAt).getTime())
    .slice(0, 5)
    .map(({ memory }) => ({
      recipientLabel: memory.recipientLabel,
      relationship: memory.relationship,
      context: memory.context,
      selectedPlanId: memory.selectedPlanId,
      productIds: memory.productIds,
      nextReminder: memory.nextReminder,
      nextSuggestion: memory.nextSuggestion,
      createdAt: memory.createdAt
    }));
}

async function readDb(): Promise<Database> {
  try {
    const content = await readFile(dbPath, "utf8");
    return JSON.parse(content) as Database;
  } catch {
    return {
      sessions: [],
      gifts: [],
      memories: []
    };
  }
}

async function writeDb(db: Database) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dbPath, JSON.stringify(db, null, 2));
}

async function mutateDb<T>(mutator: (db: Database) => T | Promise<T>): Promise<T> {
  const task = writeQueue.then(async () => {
    const db = await readDb();
    const result = await mutator(db);
    await writeDb(db);
    return result;
  });

  writeQueue = task.then(
    () => undefined,
    () => undefined
  );

  return task;
}

function scoreMemory(memory: RelationshipMemory, relationship: string, context: string) {
  let score = 0;
  const memoryRelationship = memory.relationship.toLowerCase();
  const memoryContext = `${memory.recipientLabel} ${memory.relationship} ${memory.context}`.toLowerCase();

  if (relationship && (memoryRelationship.includes(relationship) || relationship.includes(memoryRelationship))) {
    score += 8;
  }

  for (const token of context.split(/\s+|、|，|,|。/).filter(Boolean)) {
    if (token.length >= 2 && memoryContext.includes(token)) {
      score += 1;
    }
  }

  return score;
}

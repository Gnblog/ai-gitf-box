export type Product = {
  id: string;
  name: string;
  imageUrl: string;
  costUsd: number;
  suggestedPriceUsd: number;
  tags: string[];
  occasions: string[];
};

export type GiftIntent = {
  senderName: string;
  relationship: string;
  occasion: string;
  preferences: string;
  budgetUsd: number;
  context: string;
};

export type GiftPlan = {
  id: string;
  name: string;
  reason: string;
  productIds: string[];
  packagingStyle: string;
  blessing: string;
  priceUsd: number;
  estimatedCostUsd: number;
};

export type GiftSession = {
  id: string;
  intent: GiftIntent;
  plans: GiftPlan[];
  createdAt: string;
  source: "openai" | "fallback";
  memoryUsed?: number;
  fallbackReason?: string;
};

export type GiftRecord = {
  id: string;
  sessionId: string;
  senderName: string;
  intent: GiftIntent;
  selectedPlan: GiftPlan;
  checkoutUrl: string;
  giftLink: string;
  createdAt: string;
  orderStatus?: "checkout_created" | "paid" | "fulfilled";
  paidAt?: string;
  fulfilledAt?: string;
  recipientPreferences?: RecipientPreferences;
  recipientAuthorizedAt?: string;
};

export type RelationshipMemory = {
  id: string;
  recipientLabel: string;
  relationship: string;
  context: string;
  selectedPlanId: string;
  productIds: string[];
  createdAt: string;
  nextReminder: string;
  nextSuggestion: string;
};

export type MemoryContext = {
  recipientLabel: string;
  relationship: string;
  context: string;
  selectedPlanId: string;
  productIds: string[];
  nextReminder: string;
  nextSuggestion: string;
  createdAt: string;
};

export type RecipientPreferences = {
  favoriteStyles: string;
  dislikes: string;
  deliveryNote: string;
};

export type SelectPlanResponse = {
  giftId: string;
  checkoutUrl: string;
  giftLink: string;
  memory: RelationshipMemory;
};

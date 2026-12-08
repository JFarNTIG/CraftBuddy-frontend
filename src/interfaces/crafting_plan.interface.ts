export interface CraftingPlan {
  ingredients: Record<string, number>;
  leftovers: Record<string, number>;
}
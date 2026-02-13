import type { Tool } from "../interfaces/tools.interface";
import ToolBrowseItem from "./ToolBrowseItems";
import ToolIngredientsFor from "./ToolIngredientsFor";
import ToolCraftingGrid from "./ToolCraftingGrid";
import ToolStats from "./ToolStats";

export const tools: Tool[] = [
  {
    id: 'items',
    name: 'Items',
    description: 'Browse items and recipes',
    long_desc: 'Browse items and find recipes to craft a certain item.',
    renderToolContent: ToolBrowseItem
  },
  {
    id: 'ingredients',
    name: 'Ingredient Calculator',
    description: 'Calculate required ingredients',
    long_desc: 'Calculate the ingredients required to craft an item.',
    renderToolContent: ToolIngredientsFor
  },
  {
    id: 'Crafting grid',
    name: 'Crafting Grid display',
    description: 'Browse items and crafting grid recipes',
    long_desc: 'Display the crafting grid recipe for a chosen item',
    renderToolContent: ToolCraftingGrid

  },
  {
      id: 'Stats',
      name: 'Stats',
      description: 'Stats for the app',
      long_desc: 'See overall stats for the CraftBuddy app, currently only minimum and maximum ingredient amounts are implemented.',
      renderToolContent: ToolStats
    },
];
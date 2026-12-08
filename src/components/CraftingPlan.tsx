
import { Paper, Text, Stack, Divider, List } from '@mantine/core';
import type { GameEntry } from '../interfaces/games.interface';
import type { GameItem } from '../interfaces/items.interface';
import type { CraftingPlan } from '../interfaces/crafting_plan.interface';
import { WithUseApi } from './dataviews/WithUseApi';
import LoadingSpinner from './dataviews/LoadingSpinner';

export interface CraftingPlanForItemProps {
  game: GameEntry;
  item: GameItem;
  quantity: number;
}

export default function CraftingPlanForItem({
  game,
  item,
  quantity,
}: CraftingPlanForItemProps) {
  const {
    data: craftingPlan,
    loading,
    error,
  } = WithUseApi<CraftingPlan>(
    {
      url: `/api/games/${game.id}/crafting_plan?item_id=${item.id}&quantity=${quantity}`,
      method: 'GET',
    },
    [game, item, quantity],
  );

  // Loading and error states
  if (loading) return <LoadingSpinner/>;
  if (error) return <Text c="red.6">Error: {error.message}</Text>;
  if (!craftingPlan) return <Text>Server error</Text>;

  // Helper to render ingredients and leftovers
  const renderSection = (title: string, items: Record<string, number>) => {
    const entries = Object.entries(items);

    if (entries.length === 0) return null;

    return (
      <Stack gap="xs">
        <Text fw={600}>{title}</Text>
        <List size="sm" withPadding>
          {entries.map(([name, quantity]) => (
            <List.Item key={name}>
              {quantity}x {name}
            </List.Item>
          ))}
        </List>
      </Stack>
    );
  };

  return (
    <Paper p="sm" withBorder shadow="xs">
      <Stack gap="md">
        {renderSection('Gather and Craft in this order with these ingredients', craftingPlan.ingredients)}

        {Object.keys(craftingPlan.ingredients).length > 0 &&
          Object.keys(craftingPlan.leftovers).length > 0 && <Divider />}

        {renderSection('Leftovers', craftingPlan.leftovers)}

        {Object.keys(craftingPlan.ingredients).length === 0 &&
          Object.keys(craftingPlan.leftovers).length === 0 && (
            <Text c="dimmed">No ingredients required.</Text>
          )}
      </Stack>
    </Paper>
  );
}
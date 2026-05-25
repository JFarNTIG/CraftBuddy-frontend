import { Paper, Text } from '@mantine/core';
import type { GameEntry } from '../interfaces/games.interface';
import type { GameItem } from '../interfaces/items.interface';
import type { AmountCraftableResponse } from '../interfaces/amount_craftable.interface';
import { WithUseApi } from './dataviews/WithUseApi';
import LoadingSpinner from './dataviews/LoadingSpinner';

export interface AmountCraftableProps {
  game: GameEntry;
  item: GameItem;
  inventory: Record<string, number>;
  recursive: boolean;
}

export default function AmountCraftable({
  game,
  item,
  inventory,
  recursive,
}: AmountCraftableProps) {
  const query = new URLSearchParams();

  // convert inventory object to query parameters
  Object.entries(inventory).forEach(([key, value]) => {
    query.append(key, String(value));
  });

  query.append('recursive', String(recursive));

  const { data, loading, error } =
    WithUseApi<AmountCraftableResponse>(
      {
        url: `/api/games/${game.id}/items/${item.id}/amountCraftable?${query.toString()}`,
        method: 'GET',
      },
      [game, item, inventory, recursive],
    );

  if (loading) return <LoadingSpinner />;
  if (error) return <Text c="red">Error: {error.message}</Text>;
  if (!data) return <Text>No data</Text>;

  return (
    <Paper p="sm" withBorder shadow="xs">
      <Text fw={600}>{data.item}</Text>
      <Text>
        You can craft: {data['amount craftable']}
      </Text>
    </Paper>
  );
}
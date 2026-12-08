
import { useState } from 'react';
import {
  Grid,
  Paper,
  Box,
  Text,
  Center,
  NumberInput,
  useMantineTheme,
} from '@mantine/core';
import type { GameEntry } from '../interfaces/games.interface';
import type { GameItem } from '../interfaces/items.interface';
import ItemListPanel from '../components/ItemListPanel';
import CraftingPlanForItem from '../components/CraftingPlan';

interface ToolCraftingPlanProps {
  game: GameEntry;
}

export default function ToolCraftingPlan({ game }: ToolCraftingPlanProps) {
  const [selectedItem, setSelectedItem] = useState<GameItem | null>(null);
  const [desiredQuantity, setDesiredQuantity] = useState<number>(1);

  const theme = useMantineTheme();
  const headerBorder = `1px solid ${theme.colors.gray[3]}`;

  return (
    <Grid>
      <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
        <Paper h={600} withBorder shadow="xs">
          <Box
            p="sm"
            style={{
              borderBottom: headerBorder,
            }}
          >
            <Text fw={600}>Items</Text>
          </Box>

          <Box p="sm" style={{ overflowY: 'auto', height: 'calc(100% - 45px)' }}>
            <ItemListPanel game={game} onSelect={setSelectedItem} />
          </Box>
        </Paper>
      </Grid.Col>

      <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
        <Paper h={600} withBorder shadow="xs">
          <Box p="sm"
            style={{
              borderBottom: headerBorder,
            }}
          >
            <Text fw={600}>Settings</Text>
          </Box>

          <Box p="sm">
            <Text size="sm" mb="xs">
              Number to craft
            </Text>

            <NumberInput
              value={desiredQuantity}
              onChange={(value: string | number) => setDesiredQuantity(Number(value) || 1)}
              min={1}
              max={9999}
            />
          </Box>
        </Paper>
      </Grid.Col>

      <Grid.Col span={{ base: 12, lg: 6 }}>
        <Paper h={600} withBorder shadow="xs">
          <Box
            p="sm"
            style={{
              borderBottom: headerBorder,
              backgroundColor: selectedItem ? theme.colors.teal[6] : undefined,
              color: selectedItem ? theme.white : undefined,
            }}
          >
            <Text fw={600}>
              {selectedItem
                ? `Crafting Plan for ${selectedItem.name}`
                : 'Crafting Plan'}
            </Text>
          </Box>

          <Box p="sm" style={{ overflowY: 'auto', height: 'calc(100% - 45px)' }}>
            {selectedItem ? (
              <CraftingPlanForItem
                game={game}
                item={selectedItem}
                quantity={desiredQuantity}
              />
            ) : (
              <Center h="100%">
                <Text c="dimmed">No Item Selected</Text>
              </Center>
            )}
          </Box>
        </Paper>
      </Grid.Col>
    </Grid>
  );
}
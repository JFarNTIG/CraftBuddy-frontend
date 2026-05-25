import { useState } from 'react';
import {
  Grid,
  Paper,
  Box,
  Text,
  Center,
  useMantineTheme,
} from '@mantine/core';

import ItemListPanel from '../components/ItemListPanel';
import AmountCraftable from '../components/AmountCraftableDetail';
import InventoryBuilder from '../components/InventoryBuilderDetail';

import type { ToolProps } from '../interfaces/tools.interface';
import type { GameItem } from '../interfaces/items.interface';

export default function ToolIngredientsFor({ game }: ToolProps) {
  const theme = useMantineTheme();

  const [selectedCraftItem, setSelectedCraftItem] = useState<GameItem | null>(null);

  const [inventory, setInventory] = useState<Record<string, number>>({});

  const headerBorder = `1px solid ${theme.colors.gray[3]}`;

  return (
    <Box h="calc(100vh - 60px)" p="md">
      <Grid h="100%" gutter="md">

        {/* Items Panel - left */}
        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors[theme.primaryColor][6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Select Item to Craft</Text>
            </Box>

            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              <ItemListPanel
                game={game}
                onSelect={setSelectedCraftItem}
              />
            </Box>
          </Paper>
        </Grid.Col>

        {/* Inventory Panel - center */}
        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors.blue[6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Inventory</Text>
            </Box>

            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              <InventoryBuilder
                game={game}
                inventory={inventory}
                setInventory={setInventory}
              />
            </Box>
          </Paper>
        </Grid.Col>

        {/* Amount Craftable Panel - right */}
        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Paper h={600} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: selectedCraftItem
                  ? theme.colors.teal[6]
                  : theme.colors.gray[1],
                color: selectedCraftItem ? theme.white : theme.black,
              }}
            >
              <Text fw={600}>
                {selectedCraftItem
                  ? `Crafting ${selectedCraftItem.name}`
                  : 'Crafting Result'}
              </Text>
            </Box>

            <Box p="md" style={{ flex: 1, overflow: 'auto' }}>
              {selectedCraftItem ? (
                <AmountCraftable
                  game={game}
                  item={selectedCraftItem}
                  inventory={inventory}
                  recursive={true}
                />
              ) : (
                <Center>
                  <Text c="dimmed">
                    Select an item to see how many you can craft
                  </Text>
                </Center>
              )}
            </Box>
          </Paper>
        </Grid.Col>

      </Grid>
    </Box>
  );
}
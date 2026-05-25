import { useState } from 'react';
import { Box, Text, NumberInput, Button } from '@mantine/core';
import ItemListPanel from './ItemListPanel';
import type { GameItem } from '../interfaces/items.interface';
import type { GameEntry } from '../interfaces/games.interface';

export interface InventoryBuilderProps {
  game: GameEntry;
  inventory: Record<string, number>;
  setInventory: React.Dispatch<React.SetStateAction<Record<string, number>>>;
}

export default function InventoryBuilder({
  game,
  inventory,
  setInventory,
}: InventoryBuilderProps) {
  const [selectedItem, setSelectedItem] = useState<GameItem | null>(null);
  const [amount, setAmount] = useState<number>(1);

  function addItem() {
    if (!selectedItem) return;

    setInventory((prev) => ({
      ...prev,
      [selectedItem.name]:
        (prev[selectedItem.name] ?? 0) + amount,
    }));
  }

  return (
    <Box>
      <ItemListPanel game={game} onSelect={setSelectedItem} />

      {selectedItem && (
        <Box mt="md">
          <Text size="sm" mb="xs">Select Amount:</Text>
          <Text>{selectedItem.name}</Text>

          <NumberInput
            value={amount}
            onChange={(v) => setAmount(Number(v) || 1)}
            min={1}
          />

          <Button mt="sm" onClick={addItem}>
            Add to inventory
          </Button>
        </Box>
      )}

      <Box mt="lg">
        <Text fw={600}>Inventory</Text>

        {Object.keys(inventory).length === 0 ? (
          <Text c="dimmed">Empty</Text>
        ) : (
          Object.entries(inventory).map(([name, amt]) => (
            <Text key={name}>
              {amt}x {name}
            </Text>
          ))
        )}
      </Box>
    </Box>
  );
}
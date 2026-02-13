import {
  Grid,
  Paper,
  Box,
  Text,
  Center,
  useMantineTheme,
} from '@mantine/core';
import type { ToolProps } from '../interfaces/tools.interface';
import { WithUseApi } from '../components/dataviews/WithUseApi';

interface Stats {
  min: number;
  max: number;
}

export default function ToolStats({ game }: ToolProps) {
  const theme = useMantineTheme();
  const headerBorder = `1px solid ${theme.colors.gray[3]}`;

  const {data: stats} = WithUseApi<Stats>(
    {
      url: `/api/games/${game.id}/stats`,
      method: "GET",
    },
    [game],
  );

  if (!stats) return null;
  return (
    <Box h="calc(100vh - 60px)" p="md">
      <Grid h="100%" gutter="md" align="stretch" justify="center">
        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper shadow="sm" h={200} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors[theme.primaryColor][6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Min</Text>
            </Box>
            
            <Center h="100%">
              <Text size="lg" fw={500}>
              {stats.min}
              </Text>
            </Center>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
          <Paper shadow="sm" h={200} style={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              p="md"
              style={{
                borderBottom: headerBorder,
                background: theme.colors[theme.primaryColor][6],
                color: theme.white,
              }}
            >
              <Text fw={600}>Max</Text>
            </Box>
            
            <Center h="100%">
              <Text size="lg" fw={500}>
                {stats.max}
              </Text>
            </Center>
          </Paper>
        </Grid.Col>

      
      </Grid>
    </Box>
  );
}
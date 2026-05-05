import { EmojiEvents, MilitaryTech } from '@mui/icons-material';
import { Avatar, Box, Card, Chip, LinearProgress, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { api } from '../../api/client';

export function LeaderboardPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({ queryKey: ['leaderboard'], queryFn: async () => (await api.get('/leaderboard')).data });
  const entries = data?.leaderboard?.entries ?? [];

  if (isLoading) return <LinearProgress sx={{ borderRadius: 99 }} />;

  return (
    <Stack spacing={3}>
      <Typography variant="h3" sx={{ fontWeight: 900 }}>
        {t('nationalRanking')} <EmojiEvents color="warning" />
      </Typography>
      <Stack spacing={1.5}>
        {entries.map((entry: any, index: number) => (
          <Card
            key={`${entry.name}-${index}`}
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04 }}
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              background: index < 3 ? 'linear-gradient(135deg, rgba(255,176,32,.18), rgba(109,53,242,.10))' : 'background.paper'
            }}
          >
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: index < 3 ? 'warning.main' : 'rgba(109,53,242,.12)', color: index < 3 ? '#fff' : 'primary.main', fontWeight: 900 }}>
              {index + 1}
            </Box>
            <Avatar>{entry.name?.slice(0, 1)}</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={900}>{entry.name}</Typography>
              <Chip size="small" icon={<MilitaryTech />} label={entry.badges?.[0] ?? 'league'} />
            </Box>
            <Typography variant="h6" fontWeight={900}>
              {entry.points.toLocaleString()}
            </Typography>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}

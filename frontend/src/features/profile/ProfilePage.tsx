import { Insights, Person, School } from '@mui/icons-material';
import { Avatar, Box, Card, Chip, Grid, LinearProgress, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { api } from '../../api/client';

export function ProfilePage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({ queryKey: ['profile-dashboard'], queryFn: async () => (await api.get('/student/dashboard')).data });

  if (isLoading || !data) return <LinearProgress sx={{ borderRadius: 99 }} />;
  const { user, student } = data;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card sx={{ p: 3, textAlign: 'center' }}>
          <Avatar sx={{ width: 96, height: 96, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 38 }}>{user.name?.slice(0, 1)}</Avatar>
          <Typography variant="h4" fontWeight={900}>
            {user.name}
          </Typography>
          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
            <Chip icon={<School />} label={`Grade ${student.grade}`} />
            <Chip icon={<Person />} label={student.league} color="primary" />
          </Stack>
        </Card>
      </Grid>
      <Grid item xs={12} md={8}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h5" fontWeight={900}>
            <Insights color="primary" /> AI {t('recommendation')}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {data.insights?.[0]?.message?.he ?? data.insights?.[0]?.message?.en ?? 'Keep practicing functions and statistics this week.'}
          </Typography>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {student.mastery.map((item: { topic: string; score: number }) => (
              <Grid item xs={12} sm={6} key={item.topic}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(0,184,217,.08)' }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography fontWeight={800}>{item.topic}</Typography>
                    <Typography>{item.score}%</Typography>
                  </Stack>
                  <LinearProgress value={item.score} variant="determinate" sx={{ mt: 1, height: 8, borderRadius: 99 }} />
                </Box>
              </Grid>
            ))}
          </Grid>
        </Card>
      </Grid>
    </Grid>
  );
}

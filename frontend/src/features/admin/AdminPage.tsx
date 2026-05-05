import { Add, AutoAwesome, FactCheck, Groups, QueryStats, TaskAlt } from '@mui/icons-material';
import { Box, Button, Card, Chip, Grid, LinearProgress, Stack, TextField, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { api } from '../../api/client';
import { MetricCard } from '../../components/MetricCard';

export function AdminPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({ queryKey: ['admin-overview'], queryFn: async () => (await api.get('/admin/overview')).data });
  const metrics = data?.metrics;

  if (isLoading || !metrics) return <LinearProgress sx={{ borderRadius: 99 }} />;

  return (
    <Stack spacing={3}>
      <Typography variant="h3" sx={{ fontWeight: 900 }}>
        {t('admin')}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('users')} value={metrics.activeStudents} subtitle="active students" icon={<Groups fontSize="inherit" />} gradient="linear-gradient(135deg,#0078D4,#00B8D9)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('questionBank')} value={metrics.questions} subtitle="approved questions" icon={<FactCheck fontSize="inherit" />} gradient="linear-gradient(135deg,#6D35F2,#9C6BFF)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title="AI queue" value={metrics.pendingQuestions} subtitle="pending approval" icon={<AutoAwesome fontSize="inherit" />} gradient="linear-gradient(135deg,#FF8A00,#FFB020)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('analytics')} value={`${metrics.avgMastery}%`} subtitle="average mastery" icon={<QueryStats fontSize="inherit" />} gradient="linear-gradient(135deg,#1FBA67,#00BFA5)" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={7}>
          <Card sx={{ p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h5" fontWeight={900}>
                {t('questionBank')}
              </Typography>
              <Button variant="contained" startIcon={<Add />}>
                Add question
              </Button>
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
              <TextField label="Grade" size="small" />
              <TextField label="Topic" size="small" />
              <TextField label="Difficulty" size="small" />
              <TextField label="Language" size="small" />
            </Stack>
            {['Linear equations', 'Israeli innovation systems', 'Geometry area', 'Statistics'].map((item, index) => (
              <Box key={item} sx={{ p: 2, borderRadius: 3, bgcolor: index % 2 ? 'rgba(109,53,242,.06)' : 'rgba(0,184,217,.06)', mb: 1.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography fontWeight={900}>{item}</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip size="small" label={`Grade ${index + 7}`} />
                      <Chip size="small" label={index % 2 ? 'hard' : 'medium'} color={index % 2 ? 'warning' : 'primary'} />
                    </Stack>
                  </Box>
                  <Button variant="outlined">Edit</Button>
                </Stack>
              </Box>
            ))}
          </Card>
        </Grid>
        <Grid item xs={12} lg={5}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h5" fontWeight={900}>
              Weekly Challenge Editor
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField label="Challenge title" defaultValue="Heritage & Technology" />
              <TextField label="Story" multiline minRows={4} defaultValue="A math puzzle connected to Israeli innovation and heritage." />
              <TextField label="Reward points" defaultValue="250" />
              <Button variant="contained" startIcon={<TaskAlt />}>
                Publish challenge
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}

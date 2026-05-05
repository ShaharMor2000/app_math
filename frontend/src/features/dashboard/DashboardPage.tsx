import { AutoAwesome, EmojiEvents, LocalFireDepartment, MilitaryTech, Send, Shield } from '@mui/icons-material';
import { Box, Button, Card, CardContent, Chip, Grid, LinearProgress, Stack, TextField, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { AnimatedCard } from '../../components/AnimatedCard';
import { MetricCard } from '../../components/MetricCard';

function localize(value: { he: string; en: string } | undefined, lang: string) {
  return value?.[lang as 'he' | 'en'] ?? value?.en ?? '';
}

export function DashboardPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => (await api.get('/student/dashboard')).data
  });

  const student = data?.student;
  const user = data?.user;

  if (isLoading || !student) {
    return <LinearProgress sx={{ borderRadius: 99 }} />;
  }

  return (
    <Stack spacing={3}>
      <Box sx={{ textAlign: 'center', py: 1 }}>
        <Typography variant="h3" sx={{ fontWeight: 900 }}>
          {t('hello')} {user?.name}! 👋
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {i18n.language === 'he' ? 'כל שאלה היא צעד קטן, כל צעד הוא כוח גדול.' : 'Every question is a small step. Every step builds power.'}
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('totalPoints')} value={student.totalPoints.toLocaleString()} subtitle="+29 today" icon={<EmojiEvents fontSize="inherit" />} gradient="linear-gradient(135deg,#5936F0,#8D5CF6)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('league')} value={student.league} subtitle="2 wins needed" icon={<Shield fontSize="inherit" />} gradient="linear-gradient(135deg,#0078D4,#00A3FF)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('medals')} value="18" subtitle="3 new medals" icon={<MilitaryTech fontSize="inherit" />} gradient="linear-gradient(135deg,#1FBA67,#5EDB8B)" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard title={t('streak')} value={student.streakDays} subtitle={t('days')} icon={<LocalFireDepartment fontSize="inherit" />} gradient="linear-gradient(135deg,#FF8A00,#FFB020)" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={8}>
          <AnimatedCard sx={{ p: 3 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">
              <Box sx={{ width: 170, height: 170, borderRadius: '50%', display: 'grid', placeItems: 'center', background: `conic-gradient(#6D35F2 ${student.currentLevel * 18}%, #E8ECFF 0)` }}>
                <Box sx={{ width: 128, height: 128, borderRadius: '50%', bgcolor: 'background.paper', display: 'grid', placeItems: 'center' }}>
                  <Box textAlign="center">
                    <Typography variant="h3" sx={{ fontWeight: 900 }}>
                      72%
                    </Typography>
                    <Typography variant="caption">{i18n.language === 'he' ? 'התקדמות כללית' : 'Overall progress'}</Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ flex: 1, width: '100%' }}>
                <Typography variant="h5" sx={{ fontWeight: 900, mb: 2 }}>
                  {t('progress')}
                </Typography>
                {data.chart.map((value: number, index: number) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                    <Typography variant="caption" sx={{ width: 36 }}>
                      {index + 1}/7
                    </Typography>
                    <LinearProgress variant="determinate" value={value} sx={{ flex: 1, height: 10, borderRadius: 99 }} />
                    <Typography variant="caption">{value}%</Typography>
                  </Box>
                ))}
              </Box>
            </Stack>
          </AnimatedCard>
        </Grid>
        <Grid item xs={12} lg={4}>
          <AnimatedCard sx={{ p: 3, minHeight: '100%' }}>
            <Stack spacing={2}>
              <Typography variant="h5" sx={{ fontWeight: 900 }}>
                <AutoAwesome color="primary" /> AI {t('coach')}
              </Typography>
              <Typography color="text.secondary">
                {i18n.language === 'he'
                  ? 'אני כאן כדי להבין מתמטיקה בצורה פשוטה, מהנה ומדויקת עבורך.'
                  : 'I am here to make math simple, fun, and precise for you.'}
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                <Chip label={t('openExercise')} variant="outlined" color="primary" onClick={() => navigate('/practice')} />
                <Chip label={t('explainTopic')} variant="outlined" color="primary" onClick={() => navigate('/coach')} />
              </Stack>
              <TextField placeholder={t('askCoach')} InputProps={{ endAdornment: <Send color="primary" /> }} />
            </Stack>
          </AnimatedCard>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <AnimatedCard sx={{ p: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 2 }}>
              🎯 {t('missions')}
            </Typography>
            <Stack spacing={2}>
              {data.missions.map((mission: { _id: string; title: { he: string; en: string }; target: number }, index: number) => (
                <Box key={mission._id}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography fontWeight={700}>{localize(mission.title, i18n.language)}</Typography>
                    <Typography>{index === 0 ? '7/10' : index === 1 ? '15/15' : '1/3'}</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={index === 0 ? 70 : index === 1 ? 100 : 35} sx={{ mt: 1, height: 9, borderRadius: 99 }} color={index === 1 ? 'success' : 'primary'} />
                </Box>
              ))}
            </Stack>
          </AnimatedCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, color: '#fff', minHeight: 300, background: 'linear-gradient(135deg, #101A4A, #6D35F2)' }}>
            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 900 }}>
                {t('weeklyChallenge')}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                {localize(data.challenge?.title, i18n.language)}
              </Typography>
              <Typography sx={{ mt: 2, opacity: 0.88 }}>{localize(data.challenge?.story, i18n.language)}</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                {['02', '14', '36', '08'].map((unit) => (
                  <Box key={unit} sx={{ bgcolor: 'rgba(0,0,0,.25)', p: 1.5, borderRadius: 2, minWidth: 58, textAlign: 'center' }}>
                    <Typography variant="h6" fontWeight={900}>
                      {unit}
                    </Typography>
                  </Box>
                ))}
              </Stack>
              <Button variant="contained" color="secondary" sx={{ mt: 3 }} fullWidth>
                {i18n.language === 'he' ? 'לצפייה באתגר' : 'View challenge'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <AnimatedCard sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 2 }}>
              💡 {t('recommendation')}
            </Typography>
            <Typography color="text.secondary">{localize(data.recommendedLesson?.title, i18n.language)}</Typography>
            <Button onClick={() => navigate('/practice')} variant="contained" fullWidth sx={{ mt: 3 }}>
              {t('startPractice')}
            </Button>
          </AnimatedCard>
        </Grid>
      </Grid>

      <AnimatedCard sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 900, mb: 2 }}>
          {t('weaknesses')}
        </Typography>
        <Grid container spacing={2}>
          {student.mastery.map((item: { topic: string; score: number }) => (
            <Grid item xs={6} md={3} key={item.topic}>
              <Box component={motion.div} whileHover={{ scale: 1.03 }} sx={{ p: 2, borderRadius: 4, bgcolor: 'rgba(109,53,242,.08)' }}>
                <Typography fontWeight={800}>{item.topic}</Typography>
                <Typography color={item.score >= 70 ? 'success.main' : item.score >= 45 ? 'secondary.main' : 'error.main'}>{item.score}%</Typography>
                <LinearProgress variant="determinate" value={item.score} sx={{ mt: 1, height: 8, borderRadius: 99 }} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </AnimatedCard>
    </Stack>
  );
}

import { AutoAwesome, CheckCircle, Lightbulb, Send } from '@mui/icons-material';
import { Alert, Box, Button, Card, Chip, LinearProgress, Stack, TextField, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '../../api/client';
import type { Question } from '../../api/types';

function localize(value: { he: string; en: string }, lang: string) {
  return value[lang as 'he' | 'en'] ?? value.en;
}

export function PracticePage() {
  const { t, i18n } = useTranslation();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['practice-next'],
    queryFn: async () => (await api.get('/practice/next')).data
  });

  const question = data?.question as Question | undefined;

  async function submit() {
    if (!question) return;
    const { data: result } = await api.post('/practice/answer', { questionId: question._id, answer });
    setFeedback(result);
  }

  if (isLoading) return <LinearProgress sx={{ borderRadius: 99 }} />;

  return (
    <Stack spacing={3} sx={{ maxWidth: 980, mx: 'auto' }}>
      <Typography variant="h3" sx={{ fontWeight: 900 }}>
        {t('personalPractice')}
      </Typography>
      {question ? (
        <Card component={motion.div} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} sx={{ p: { xs: 3, md: 4 } }}>
          <Stack spacing={2.5}>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Chip label={question.topic} color="primary" />
              <Chip label={question.difficulty} color={question.difficulty === 'hard' ? 'error' : question.difficulty === 'medium' ? 'warning' : 'success'} />
              <Chip label={`Grade ${question.grade}`} variant="outlined" />
            </Stack>
            <Box sx={{ p: 3, borderRadius: 4, bgcolor: 'rgba(109,53,242,.08)' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.6 }}>
                {localize(question.prompt, i18n.language)}
              </Typography>
            </Box>
            <TextField label={t('answerPlaceholder')} value={answer} onChange={(event) => setAnswer(event.target.value)} fullWidth />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button variant="outlined" startIcon={<Lightbulb />} onClick={() => setFeedback({ explanation: { he: 'רמז: פתחו סוגריים ואז אחדו איברים דומים.', en: 'Hint: Expand parentheses, then combine like terms.' } })}>
                {t('hint')}
              </Button>
              <Button variant="outlined" startIcon={<AutoAwesome />} onClick={() => setFeedback({ explanation: question.explanation })}>
                {t('explanation')}
              </Button>
              <Button variant="contained" startIcon={<Send />} onClick={submit}>
                {t('submit')}
              </Button>
            </Stack>
            {feedback && (
              <Box component={motion.div} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <Alert severity={feedback.isCorrect ? 'success' : feedback.type === 'conceptual' ? 'warning' : 'info'} icon={feedback.isCorrect ? <CheckCircle /> : undefined}>
                  <Typography fontWeight={800}>
                    {feedback.isCorrect
                      ? i18n.language === 'he'
                        ? `נכון! קיבלת ${feedback.pointsAwarded} נקודות`
                        : `Correct! You gained ${feedback.pointsAwarded} points`
                      : localize(feedback.explanation, i18n.language)}
                  </Typography>
                  {!feedback.isCorrect && feedback.remediation && <Typography>{localize(feedback.remediation, i18n.language)}</Typography>}
                </Alert>
              </Box>
            )}
            <Button
              color="secondary"
              onClick={() => {
                setFeedback(null);
                setAnswer('');
                refetch();
              }}
            >
              {i18n.language === 'he' ? 'שאלה נוספת' : 'Next question'}
            </Button>
          </Stack>
        </Card>
      ) : (
        <Alert severity="info">No question found. Run `npm run seed` after MongoDB is available.</Alert>
      )}
    </Stack>
  );
}

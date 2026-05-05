import { Psychology, Send, TipsAndUpdates } from '@mui/icons-material';
import { Box, Button, Card, Chip, Grid, Stack, TextField, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '../../api/client';

export function CoachPage() {
  const { t, i18n } = useTranslation();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        i18n.language === 'he'
          ? 'שלום! שלחו לי תרגיל או נושא, ואני אפרק אותו לצעדים ברורים.'
          : 'Hi! Send me an exercise or topic, and I will break it into clear steps.'
    }
  ]);

  async function send() {
    if (!message.trim()) return;
    const next = [...messages, { role: 'user', content: message }];
    setMessages(next);
    setMessage('');
    const { data } = await api.post('/coach/message', { message });
    setMessages([...next, data.reply]);
  }

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} lg={8}>
        <Card sx={{ p: 3, minHeight: 'calc(100vh - 130px)', display: 'flex', flexDirection: 'column' }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
            <Psychology color="primary" />
            <Typography variant="h4" sx={{ fontWeight: 900 }}>
              {t('coach')}
            </Typography>
          </Stack>
          <Stack spacing={2} sx={{ flex: 1 }}>
            {messages.map((item, index) => (
              <Box
                key={index}
                component={motion.div}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                sx={{
                  alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '78%',
                  p: 2,
                  borderRadius: 4,
                  color: item.role === 'user' ? '#fff' : 'text.primary',
                  bgcolor: item.role === 'user' ? 'primary.main' : 'rgba(109,53,242,.08)'
                }}
              >
                <Typography>{item.content}</Typography>
              </Box>
            ))}
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
            <TextField fullWidth placeholder={t('askCoach')} value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && send()} />
            <Button variant="contained" onClick={send} aria-label={t('submit')}>
              <Send />
            </Button>
          </Stack>
        </Card>
      </Grid>
      <Grid item xs={12} lg={4}>
        <Stack spacing={2}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              <TipsAndUpdates color="warning" /> {i18n.language === 'he' ? 'מה המאמן יודע לעשות?' : 'Coach abilities'}
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
              {['Hints', 'Step-by-step', 'Mistake analysis', 'Adaptive level', 'Hebrew', 'English'].map((label) => (
                <Chip key={label} label={label} color="primary" variant="outlined" />
              ))}
            </Stack>
          </Card>
          <Card sx={{ p: 3, background: 'linear-gradient(135deg,#00B8D9,#6D35F2)', color: '#fff' }}>
            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              {i18n.language === 'he' ? 'נתיב למידה אישי' : 'Personal learning path'}
            </Typography>
            <Typography sx={{ mt: 1, opacity: 0.9 }}>
              {i18n.language === 'he'
                ? 'המערכת מזהה חולשות, בונה רצף שאלות וממליצה על הנושא הבא.'
                : 'The system detects weak topics, builds question sequences, and recommends the next topic.'}
            </Typography>
          </Card>
        </Stack>
      </Grid>
    </Grid>
  );
}

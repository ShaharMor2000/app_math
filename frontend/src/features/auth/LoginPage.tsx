import { AutoAwesome, LoginRounded, School, Shield } from '@mui/icons-material';
import { Alert, Box, Button, Card, Chip, Container, Grid, Stack, TextField, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { useAuth } from '../../app/AuthContext';

export function LoginPage() {
  const { t } = useTranslation();
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('student@mathcoach.local');
  const [password, setPassword] = useState('Password123');
  const [error, setError] = useState('');

  async function submit(event: FormEvent, role: 'student' | 'admin') {
    event.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate(role === 'admin' ? '/admin' : '/');
    } catch {
      try {
        await register({
          name: role === 'admin' ? 'Admin' : 'נועם לוי',
          email,
          password,
          role,
          grade: 8
        });
        navigate(role === 'admin' ? '/admin' : '/');
      } catch {
        setError('Login failed. Run the seed script or register with a new email.');
      }
    }
  }

  async function loginAsAdmin() {
    setError('');
    try {
      await login('admin@mathcoach.local', 'Password123');
      navigate('/admin');
    } catch {
      setError('Admin login failed. Run the seed script first.');
    }
  }

  return (
    <Container maxWidth="lg" sx={{ minHeight: '100vh', display: 'grid', alignItems: 'center', py: 4 }}>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <Box component={motion.div} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 5 }}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box sx={{ width: 54, height: 54, borderRadius: 4, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#FFB020,#6D35F2)' }}>
                  <AutoAwesome />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 900 }}>
                    {t('appName')}
                  </Typography>
                  <Typography color="text.secondary">{t('tagline')}</Typography>
                </Box>
              </Stack>
              <LanguageSwitcher />
            </Stack>

            <Typography variant="h2" sx={{ fontWeight: 900, maxWidth: 560, fontSize: { xs: 42, md: 58 } }}>
              {t('loginTitle')}
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mt: 2, maxWidth: 540, lineHeight: 1.7 }}>
              {t('loginSubtitle')}
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ mt: 4 }}>
              {['AI Diagnostic', 'Gamified Missions', 'RTL / LTR', 'National Challenges'].map((label) => (
                <Chip key={label} label={label} color="primary" variant="outlined" />
              ))}
            </Stack>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card component={motion.form} onSubmit={(event) => submit(event, 'student')} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} sx={{ p: { xs: 3, md: 4 } }}>
            <Stack spacing={2.5}>
              <Typography variant="h4" sx={{ fontWeight: 900 }}>
                {t('studentLogin')}
              </Typography>
              {error && <Alert severity="error">{error}</Alert>}
              <TextField label={t('email')} type="email" value={email} onChange={(event) => setEmail(event.target.value)} fullWidth />
              <TextField label={t('password')} type="password" value={password} onChange={(event) => setPassword(event.target.value)} fullWidth />
              <Button type="submit" size="large" variant="contained" startIcon={<School />}>
                {t('studentLogin')}
              </Button>
              <Button
                size="large"
                variant="outlined"
                startIcon={<Shield />}
                onClick={loginAsAdmin}
              >
                {t('adminLogin')}
              </Button>
              <Button startIcon={<LoginRounded />} onClick={() => setEmail(`student${Date.now()}@mathcoach.local`)}>
                {t('register')}
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

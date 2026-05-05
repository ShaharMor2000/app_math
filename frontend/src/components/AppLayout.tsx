import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Switch,
  Toolbar,
  Typography,
  useMediaQuery
} from '@mui/material';
import {
  AdminPanelSettings,
  EmojiEvents,
  HomeRounded,
  Logout,
  Menu,
  Person,
  Psychology,
  QueryStats,
  RocketLaunch
} from '@mui/icons-material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '../app/AuthContext';

const drawerWidth = 270;

export function AppLayout({ mode, setMode }: { mode: 'light' | 'dark'; setMode: (mode: 'light' | 'dark') => void }) {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const compact = useMediaQuery('(max-width:900px)');
  const [open, setOpen] = useState(false);

  const navItems =
    user?.role === 'admin'
      ? [{ label: t('admin'), icon: <AdminPanelSettings />, path: '/admin' }]
      : [
          { label: t('dashboard'), icon: <HomeRounded />, path: '/' },
          { label: t('diagnostic'), icon: <RocketLaunch />, path: '/practice' },
          { label: t('leaderboard'), icon: <EmojiEvents />, path: '/leaderboard' },
          { label: t('coach'), icon: <Psychology />, path: '/coach' },
          { label: t('progress'), icon: <QueryStats />, path: '/profile' },
          { label: t('profile'), icon: <Person />, path: '/profile' }
        ];

  const drawer = (
    <Box sx={{ height: '100%', p: 2, display: 'flex', flexDirection: 'column', color: '#fff', background: 'linear-gradient(180deg, #06184A 0%, #050C2C 100%)' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 2 }}>
        <Box sx={{ width: 42, height: 42, borderRadius: 3, display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#FFB020,#6D35F2)' }}>
          <Psychology />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            {t('appName')}
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.82 }}>
            {t('tagline')}
          </Typography>
        </Box>
      </Stack>
      <List sx={{ mt: 3 }}>
        {navItems.map((item) => {
          const selected = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path);
                setOpen(false);
              }}
              sx={{
                my: 0.75,
                borderRadius: 3,
                color: '#fff',
                '&.Mui-selected': { background: 'linear-gradient(135deg,#7C4DFF,#4A2DF1)' },
                '&:hover': { backgroundColor: 'rgba(255,255,255,.10)' }
              }}
            >
              <ListItemIcon sx={{ minWidth: 42, color: 'inherit' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700 }} />
            </ListItemButton>
          );
        })}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: 'rgba(255,255,255,.12)', my: 2 }} />
      <Stack spacing={1}>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {user?.name}
        </Typography>
        <Button
          startIcon={<Logout />}
          color="inherit"
          onClick={() => {
            logout();
            navigate('/login');
          }}
          sx={{ justifyContent: 'flex-start' }}
        >
          {t('logout')}
        </Button>
      </Stack>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer
        variant={compact ? 'temporary' : 'permanent'}
        open={compact ? open : true}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: drawerWidth, border: 0, background: 'transparent' } }}
      >
        {drawer}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, width: compact ? '100%' : `calc(100% - ${drawerWidth}px)` }}>
        <Toolbar sx={{ gap: 2, justifyContent: 'space-between', minHeight: 74 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            {compact && (
              <IconButton onClick={() => setOpen(true)}>
                <Menu />
              </IconButton>
            )}
            <LanguageSwitcher />
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="caption">Dark</Typography>
            <Switch checked={mode === 'dark'} onChange={(event) => setMode(event.target.checked ? 'dark' : 'light')} />
          </Stack>
        </Toolbar>
        <Box sx={{ px: { xs: 2, md: 3 }, pb: 4 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

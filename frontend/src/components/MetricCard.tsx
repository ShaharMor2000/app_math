import { Box, Typography } from '@mui/material';
import { AnimatedCard } from './AnimatedCard';

export function MetricCard({
  title,
  value,
  subtitle,
  gradient,
  icon
}: {
  title: string;
  value: string | number;
  subtitle: string;
  gradient: string;
  icon: React.ReactNode;
}) {
  return (
    <AnimatedCard sx={{ p: 3, color: '#fff', background: gradient, overflow: 'hidden', position: 'relative' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'center' }}>
        <Box>
          <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 900, mt: 0.5 }}>
            {value}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.92, mt: 0.5 }}>
            {subtitle}
          </Typography>
        </Box>
        <Box sx={{ fontSize: 42, filter: 'drop-shadow(0 12px 18px rgba(0,0,0,.20))' }}>{icon}</Box>
      </Box>
    </AnimatedCard>
  );
}

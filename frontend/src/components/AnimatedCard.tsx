import { Card, CardProps } from '@mui/material';
import { motion } from 'framer-motion';

export function AnimatedCard(props: CardProps) {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -4 }}
      {...props}
    />
  );
}

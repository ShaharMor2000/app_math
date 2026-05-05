import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={i18n.language}
      onChange={(_, value) => {
        if (!value) return;
        localStorage.setItem('mathcoach-lang', value);
        i18n.changeLanguage(value);
      }}
      sx={{ bgcolor: 'background.paper', borderRadius: 3, boxShadow: '0 12px 28px rgba(32, 43, 88, 0.10)' }}
    >
      <ToggleButton value="he">HE</ToggleButton>
      <ToggleButton value="en">EN</ToggleButton>
    </ToggleButtonGroup>
  );
}

import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '../../src/components/ui/EmptyState';

export default function OutfitsScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <EmptyState
        icon="grid-outline"
        title={t('outfits.emptyTitle')}
        subtitle={t('outfits.emptySubtitle')}
      />
    </SafeAreaView>
  );
}

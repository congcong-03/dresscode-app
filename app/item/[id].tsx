import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useClothingItem, useDeleteClothingItem } from '../../src/hooks/useClothingItems';
import { useRecordWear, useWearLogs, useWornToday } from '../../src/hooks/useWearLog';
import { useImageDelete } from '../../src/hooks/useImageUpload';
import { WearButton } from '../../src/components/clothing/WearButton';
import { Tag } from '../../src/components/ui/Tag';
import { Card } from '../../src/components/ui/Card';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { AnimatedPressable } from '../../src/components/ui/AnimatedPressable';
import { formatPrice, formatDate } from '../../src/utils/formatters';
import { formatCostPerWear, getCPWColor } from '../../src/utils/costPerWear';
import Toast from 'react-native-toast-message';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { width } = useWindowDimensions();

  const { data: item, isLoading } = useClothingItem(id);
  const { data: wearLogs } = useWearLogs(id);
  const { data: wornToday } = useWornToday(id);
  const recordWear = useRecordWear();
  const deleteItem = useDeleteClothingItem();
  const deleteImage = useImageDelete();

  const cpw = item?.price != null ? parseFloat(formatCostPerWear(item.price, item.wear_count).replace(/[^0-9.]/g, '')) : null;
  const cpwColor = getCPWColor(cpw, theme.colors.accent, theme.colors.textSecondary);

  const handleWear = () => {
    recordWear.mutate(id, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: '已记录穿着 ✅', position: 'top', visibilityTime: 1500 });
      },
    });
  };

  const handleDelete = () => {
    Alert.alert(t('item.delete'), t('item.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => {
          if (item?.image_url) {
            deleteImage.mutate(item.image_url);
          }
          deleteItem.mutate(id, {
            onSuccess: () => {
              router.back();
              Toast.show({ type: 'success', text1: '已删除', position: 'top' });
            },
          });
        },
      },
    ]);
  };

  // Group wear logs by month
  const groupedLogs = (wearLogs ?? []).reduce((acc, log) => {
    const date = new Date(log.worn_at);
    const key = `${date.getFullYear()}年${date.getMonth() + 1}月`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(log);
    return acc;
  }, {} as Record<string, typeof wearLogs>);

  if (!item && !isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>单品不存在或已被删除</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View
          style={{
            width: width,
            height: width * 1.2,
            backgroundColor: theme.colors.surface,
          }}
        >
          {item?.image_url ? (
            <Image
              source={{ uri: item.image_url }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
              transition={400}
            />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="shirt-outline" size={64} color={theme.colors.textTertiary} />
              <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: theme.spacing.md }]}>
                {t('item.noImage')}
              </Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={{ padding: theme.spacing.lg }}>
          {/* Name & Category */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.spacing.md }}>
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.headline, { color: theme.colors.textPrimary }]}>
                {item?.name ?? '...'}
              </Text>
              {item?.category && (
                <Text style={[theme.typography.caption, { color: theme.colors.accent, marginTop: 2 }]}>
                  {t(`categories.${item.category}`)}
                </Text>
              )}
            </View>
            <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
              <AnimatedPressable
                onPress={() => router.push(`/edit-item/${id}`)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: theme.colors.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="pencil" size={18} color={theme.colors.textSecondary} />
              </AnimatedPressable>
              <AnimatedPressable
                onPress={handleDelete}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: '#FFF0F0',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
              </AnimatedPressable>
            </View>
          </View>

          {/* Tags */}
          {item?.tags && Array.isArray(item.tags) && item.tags.length > 0 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm, marginBottom: theme.spacing.xl }}>
              {item.tags.map((tag: any) => (
                <Tag key={tag.id} label={tag.name} color={tag.color} />
              ))}
            </View>
          )}

          {/* Info Cards */}
          <View style={{ flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.md }}>
            <Card style={{ flex: 1 }}>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: 2 }]}>
                {t('item.purchaseDate')}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary, fontWeight: '500' }]}>
                {formatDate(item?.purchase_date)}
              </Text>
            </Card>
            <Card style={{ flex: 1 }}>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: 2 }]}>
                {t('item.price')}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary, fontWeight: '500' }]}>
                {formatPrice(item?.price)}
              </Text>
            </Card>
          </View>

          <View style={{ flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.xl }}>
            <Card style={{ flex: 1 }}>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: 2 }]}>
                {t('item.wearCount')}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary, fontWeight: '500' }]}>
                {item?.wear_count ?? 0} {t('item.times')}
              </Text>
            </Card>
            <Card style={{ flex: 1, backgroundColor: cpwColor + '10' }}>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginBottom: 2 }]}>
                {t('item.costPerWear')}
              </Text>
              <Text style={[theme.typography.price, { color: cpwColor }]}>
                {formatCostPerWear(item?.price, item?.wear_count ?? 0)}
              </Text>
            </Card>
          </View>

          {/* Notes */}
          {item?.notes && (
            <Card style={{ marginBottom: theme.spacing.xl }}>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                {item.notes}
              </Text>
            </Card>
          )}

          {/* Wear Button */}
          <View style={{ paddingBottom: theme.spacing.xl }}>
            <WearButton
              onPress={handleWear}
              disabled={wornToday ?? false}
              wearCount={item?.wear_count ?? 0}
            />
          </View>

          {/* Wear History */}
          {wearLogs && wearLogs.length > 0 && (
            <View style={{ marginBottom: theme.spacing.xxxl }}>
              <SectionHeader title={`${t('item.wearHistory')} (${wearLogs.length})`} />
              {Object.entries(groupedLogs).map(([month, logs]) => (
                <View key={month} style={{ paddingHorizontal: theme.spacing.lg }}>
                  <Text
                    style={[
                      theme.typography.label,
                      { color: theme.colors.textTertiary, marginTop: theme.spacing.md, marginBottom: theme.spacing.sm },
                    ]}
                  >
                    {month}
                  </Text>
                  {logs!.map((log) => (
                    <View
                      key={log.id}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: theme.spacing.sm,
                        paddingHorizontal: theme.spacing.md,
                      }}
                    >
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: theme.colors.accent,
                          marginRight: theme.spacing.md,
                        }}
                      />
                      <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, flex: 1 }]}>
                        {formatDate(log.worn_at)}
                      </Text>
                      <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
                        {new Date(log.worn_at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

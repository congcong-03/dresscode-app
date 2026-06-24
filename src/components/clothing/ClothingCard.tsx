import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { ClothingItemWithTags } from '../../types/database';
import { AnimatedPressable } from '../ui/AnimatedPressable';
import { CategoryIcon } from './CategoryIcon';
import { Tag } from '../ui/Tag';
import { formatPrice } from '../../utils/formatters';

interface ClothingCardProps {
  item: ClothingItemWithTags;
  onPress: () => void;
  size?: 'small' | 'medium';
}

export function ClothingCard({ item, onPress, size = 'medium' }: ClothingCardProps) {
  const theme = useTheme();
  const isSmall = size === 'small';

  const blurhash = 'L5H2EC=PM+yV0g-mq.wG9c010J{}I';

  return (
    <AnimatedPressable
      onPress={onPress}
      style={{
        flex: 1,
        borderRadius: theme.radii.lg,
        backgroundColor: theme.colors.card,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: theme.colors.borderLight,
        shadowColor: theme.shadows.card.shadowColor,
        shadowOffset: theme.shadows.card.shadowOffset,
        shadowOpacity: theme.shadows.card.shadowOpacity,
        shadowRadius: theme.shadows.card.shadowRadius,
        elevation: theme.shadows.card.elevation,
      }}
    >
      <View>
        {/* Image */}
        <View
          style={{
            aspectRatio: isSmall ? 1 : 3 / 4,
            backgroundColor: theme.colors.surfaceSecondary,
          }}
        >
          {item.image_url ? (
            <Image
              source={{ uri: item.image_url }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
              placeholder={{ blurhash }}
              transition={300}
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CategoryIcon category={item.category} size={36} color={theme.colors.textTertiary} />
            </View>
          )}

          {/* Wear count badge */}
          {item.wear_count > 0 && (
            <View
              style={{
                position: 'absolute',
                top: theme.spacing.sm,
                right: theme.spacing.sm,
                backgroundColor: 'rgba(92,61,46,0.7)',
                borderRadius: theme.radii.md,
                paddingHorizontal: theme.spacing.sm + 2,
                paddingVertical: 3,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 3,
              }}
            >
              <Ionicons name="footsteps" size={11} color="#FFF" />
              <Text style={{ color: '#FFF', fontSize: 11, fontWeight: '700' }}>
                {item.wear_count}
              </Text>
            </View>
          )}
        </View>

        {/* Info */}
        <View style={{ padding: isSmall ? theme.spacing.sm + 2 : theme.spacing.md }}>
          <Text
            style={[
              theme.typography.caption,
              {
                fontWeight: '700',
                color: theme.colors.textPrimary,
                marginBottom: 3,
              },
            ]}
            numberOfLines={1}
          >
            {item.name}
          </Text>

          {!isSmall && (
            <>
              {/* Tags */}
              {item.tags && Array.isArray(item.tags) && item.tags.length > 0 && (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                  {item.tags.slice(0, 2).map((tag) => (
                    <Tag
                      key={tag.id}
                      label={tag.name}
                      color={tag.color}
                      small
                    />
                  ))}
                </View>
              )}

              {/* Price */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: theme.spacing.sm }}>
                <CategoryIcon category={item.category} size={12} color={theme.colors.textTertiary} />
                {item.price != null && (
                  <Text
                    style={[
                      theme.typography.caption,
                      {
                        color: theme.colors.textSecondary,
                        marginLeft: theme.spacing.xs,
                        fontWeight: '500',
                      },
                    ]}
                  >
                    {formatPrice(item.price)}
                  </Text>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </AnimatedPressable>
  );
}

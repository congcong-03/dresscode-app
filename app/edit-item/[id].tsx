import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useClothingItem, useUpdateClothingItem } from '../../src/hooks/useClothingItems';
import { useImageUpload, useImageDelete } from '../../src/hooks/useImageUpload';
import { ImagePicker } from '../../src/components/ui/ImagePicker';
import { TagSelector } from '../../src/components/ui/TagSelector';
import { Button } from '../../src/components/ui/Button';
import { CategoryIcon } from '../../src/components/clothing/CategoryIcon';
import { ClothingCategory } from '../../src/types/database';
import { CATEGORIES } from '../../src/constants/categories';
import Toast from 'react-native-toast-message';

export default function EditItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const { data: item, isLoading: loadingItem } = useClothingItem(id);
  const updateItem = useUpdateClothingItem();
  const uploadImage = useImageUpload();
  const deleteImage = useImageDelete();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ClothingCategory>('clothing');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [purchaseDate, setPurchaseDate] = useState('');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [imageChanged, setImageChanged] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setCategory(item.category);
      setPurchaseDate(item.purchase_date ?? '');
      setPrice(item.price != null ? String(item.price) : '');
      setNotes(item.notes ?? '');
      setImageUri(item.image_url);
      if (item.tags && Array.isArray(item.tags)) {
        setSelectedTags(item.tags.map((t: any) => t.id));
      }
    }
  }, [item]);

  const handleSave = async () => {
    if (!name.trim()) {
      Toast.show({ type: 'error', text1: '请输入单品名称', position: 'top' });
      return;
    }
    setSaving(true);

    try {
      let imageUrl = imageUri;

      if (imageChanged && imageUri && !imageUri.startsWith('http')) {
        imageUrl = await uploadImage.mutateAsync(imageUri);
        if (item?.image_url) {
          deleteImage.mutate(item.image_url);
        }
      }

      await updateItem.mutateAsync({
        id,
        updates: {
          name: name.trim(),
          image_url: imageUrl,
          category,
          purchase_date: purchaseDate || null,
          price: price ? parseFloat(price) : null,
          notes: notes.trim() || null,
        },
        tagIds: selectedTags,
      });

      Toast.show({ type: 'success', text1: '更新成功 ✨', position: 'top' });
      router.back();
    } catch (err: any) {
      Toast.show({ type: 'error', text1: err.message || '更新失败', position: 'top' });
    } finally {
      setSaving(false);
    }
  };

  if (loadingItem) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: theme.spacing.lg, paddingBottom: theme.spacing.xxxl * 2 }}
          >
            <ImagePicker
              imageUri={imageUri}
              onImagePicked={(uri) => {
                setImageUri(uri);
                setImageChanged(true);
              }}
            />

            <View style={{ marginTop: theme.spacing.xl, marginBottom: theme.spacing.xl }}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                {t('item.name')} *
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder={t('item.namePlaceholder')}
                placeholderTextColor={theme.colors.textTertiary}
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radii.md,
                  paddingHorizontal: theme.spacing.lg,
                  paddingVertical: theme.spacing.md + 2,
                  fontSize: 16,
                  color: theme.colors.textPrimary,
                  borderWidth: 0.5,
                  borderColor: theme.colors.borderLight,
                }}
              />
            </View>

            <View style={{ marginBottom: theme.spacing.xl }}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                {t('item.category')}
              </Text>
              <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
                {CATEGORIES.map((cat) => (
                  <Pressable
                    key={cat.key}
                    onPress={() => setCategory(cat.key)}
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      paddingVertical: theme.spacing.md,
                      borderRadius: theme.radii.md,
                      backgroundColor: category === cat.key ? theme.colors.accentLight : theme.colors.surface,
                      borderWidth: 1.5,
                      borderColor: category === cat.key ? theme.colors.accent : theme.colors.borderLight,
                    }}
                  >
                    <CategoryIcon category={cat.key} size={20} color={category === cat.key ? theme.colors.accent : theme.colors.textTertiary} />
                    <Text style={{ fontSize: 11, marginTop: 4, color: category === cat.key ? theme.colors.accent : theme.colors.textSecondary, fontWeight: category === cat.key ? '600' : '400' }}>
                      {t(`categories.${cat.key}`)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={{ marginBottom: theme.spacing.xl }}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                {t('item.tags')}
              </Text>
              <TagSelector selected={selectedTags} onChange={setSelectedTags} />
            </View>

            <View style={{ flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.xl }}>
              <View style={{ flex: 1 }}>
                <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                  {t('item.price')}
                </Text>
                <TextInput
                  value={price}
                  onChangeText={setPrice}
                  placeholder={t('item.pricePlaceholder')}
                  placeholderTextColor={theme.colors.textTertiary}
                  keyboardType="decimal-pad"
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.radii.md,
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.md + 2,
                    fontSize: 16,
                    color: theme.colors.textPrimary,
                    borderWidth: 0.5,
                    borderColor: theme.colors.borderLight,
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                  {t('item.purchaseDate')}
                </Text>
                <TextInput
                  value={purchaseDate}
                  onChangeText={setPurchaseDate}
                  placeholder="2024-01-15"
                  placeholderTextColor={theme.colors.textTertiary}
                  keyboardType="numbers-and-punctuation"
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.radii.md,
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.md + 2,
                    fontSize: 16,
                    color: theme.colors.textPrimary,
                    borderWidth: 0.5,
                    borderColor: theme.colors.borderLight,
                  }}
                />
              </View>
            </View>

            <View style={{ marginBottom: theme.spacing.xxl }}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: '500' }]}>
                {t('item.notes')}
              </Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder={t('item.notesPlaceholder')}
                placeholderTextColor={theme.colors.textTertiary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radii.md,
                  paddingHorizontal: theme.spacing.lg,
                  paddingVertical: theme.spacing.md,
                  fontSize: 16,
                  color: theme.colors.textPrimary,
                  borderWidth: 0.5,
                  borderColor: theme.colors.borderLight,
                  minHeight: 80,
                }}
              />
            </View>

            <Button
              title={t('item.save')}
              onPress={handleSave}
              fullWidth
              size="lg"
              loading={saving}
              disabled={!name.trim()}
            />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import React from 'react';
import { Pressable, Text, View, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ExpoImagePicker from 'expo-image-picker';
import { useTheme } from '../../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';

interface ImagePickerProps {
  imageUri: string | null;
  onImagePicked: (uri: string) => void;
}

export function ImagePicker({ imageUri, onImagePicked }: ImagePickerProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const pickImage = async () => {
    const { status } = await ExpoImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('', '需要相册权限才能选择图片');
      return;
    }

    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ExpoImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]) {
      onImagePicked(result.assets[0].uri);
    }
  };

  return (
    <Pressable onPress={pickImage}>
      {imageUri ? (
        <View
          style={{
            width: '100%',
            aspectRatio: 3 / 4,
            borderRadius: theme.radii.lg,
            overflow: 'hidden',
            backgroundColor: theme.colors.surfaceSecondary,
          }}
        >
          <Image source={{ uri: imageUri }} style={{ width: '100%', height: '100%' }} />
          <View
            style={{
              position: 'absolute',
              bottom: theme.spacing.md,
              right: theme.spacing.md,
              backgroundColor: 'rgba(0,0,0,0.5)',
              borderRadius: theme.radii.full,
              padding: theme.spacing.sm,
            }}
          >
            <Ionicons name="camera-reverse" size={20} color="#FFF" />
          </View>
        </View>
      ) : (
        <View
          style={{
            width: '100%',
            aspectRatio: 3 / 4,
            borderRadius: theme.radii.lg,
            borderWidth: 2,
            borderColor: theme.colors.border,
            borderStyle: 'dashed',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.colors.surfaceSecondary,
          }}
        >
          <Ionicons name="camera-outline" size={40} color={theme.colors.textTertiary} />
          <Text
            style={[
              theme.typography.caption,
              { color: theme.colors.textSecondary, marginTop: theme.spacing.md },
            ]}
          >
            {t('item.imageTip')}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

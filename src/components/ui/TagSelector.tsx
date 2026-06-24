import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { useTags, useCreateTag, useDeleteTag } from '../../hooks/useTags';
import { TagRecord } from '../../types/database';

const COLORS = ['#8E9AAF', '#2B2D42', '#4ECDC4', '#E6A4B4', '#D4A574', '#C1D5A4', '#F48484', '#A8D8EA', '#6B9BD2', '#FF9500'];

interface TagSelectorProps {
  selected: string[];
  onChange: (tagIds: string[]) => void;
}

export function TagSelector({ selected, onChange }: TagSelectorProps) {
  const theme = useTheme();
  const { data: allTags } = useTags();
  const createTag = useCreateTag();
  const deleteTag = useDeleteTag();
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');

  const toggleTag = (tagId: string) => {
    if (selected.includes(tagId)) {
      onChange(selected.filter((id) => id !== tagId));
    } else {
      onChange([...selected, tagId]);
    }
  };

  const handleCreate = async () => {
    const name = newName.trim();
    if (!name) return;
    if (name.length > 10) {
      Alert.alert('', '标签名称不能超过10个字');
      return;
    }
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const result = await createTag.mutateAsync({ name, color });
    onChange([...selected, result.id]);
    setNewName('');
    setShowCreate(false);
  };

  const handleDelete = (tag: TagRecord) => {
    Alert.alert('删除标签', `确定删除「${tag.name}」吗？已使用此标签的单品不受影响。`, [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: () => {
          deleteTag.mutate(tag.id);
          onChange(selected.filter((id) => id !== tag.id));
        },
      },
    ]);
  };

  return (
    <View style={{ gap: theme.spacing.sm }}>
      {/* Tag list */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
        {allTags?.map((tag) => {
          const isSelected = selected.includes(tag.id);
          return (
            <Pressable
              key={tag.id}
              onPress={() => toggleTag(tag.id)}
              onLongPress={() => handleDelete(tag)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: isSelected ? tag.color + '20' : theme.colors.surface,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                borderRadius: theme.radii.full,
                borderWidth: 1,
                borderColor: isSelected ? tag.color : theme.colors.borderLight,
                gap: 4,
              }}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: tag.color,
                }}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: isSelected ? '600' : '400',
                  color: isSelected ? tag.color : theme.colors.textSecondary,
                }}
              >
                {tag.name}
              </Text>
            </Pressable>
          );
        })}

        {/* Create new tag button */}
        <Pressable
          onPress={() => setShowCreate(!showCreate)}
          style={{
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.radii.full,
            borderWidth: 1,
            borderStyle: 'dashed',
            borderColor: theme.colors.border,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Ionicons name="add-outline" size={14} color={theme.colors.accent} />
          <Text style={{ fontSize: 13, color: theme.colors.accent, fontWeight: '500' }}>
            新建标签
          </Text>
        </Pressable>
      </View>

      {/* Create form */}
      {showCreate && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.sm,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.md,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
          }}
        >
          <TextInput
            value={newName}
            onChangeText={setNewName}
            placeholder="输入标签名..."
            placeholderTextColor={theme.colors.textTertiary}
            autoFocus
            maxLength={10}
            style={{
              flex: 1,
              fontSize: 14,
              color: theme.colors.textPrimary,
              paddingVertical: 4,
            }}
            onSubmitEditing={handleCreate}
            returnKeyType="done"
          />
          <Pressable
            onPress={handleCreate}
            disabled={!newName.trim() || createTag.isPending}
            style={{
              paddingHorizontal: theme.spacing.md,
              paddingVertical: theme.spacing.xs,
              borderRadius: theme.radii.full,
              backgroundColor: newName.trim() ? theme.colors.accent : theme.colors.border,
            }}
          >
            <Text style={{ fontSize: 13, color: '#FFF', fontWeight: '600' }}>创建</Text>
          </Pressable>
          <Pressable onPress={() => { setShowCreate(false); setNewName(''); }}>
            <Ionicons name="close" size={18} color={theme.colors.textTertiary} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../providers/AuthProvider';
import * as storageApi from '../services/api/storage';

export function useImageUpload() {
  const { user } = useAuth();

  return useMutation({
    mutationFn: (uri: string) => storageApi.uploadImage(uri, user!.id),
  });
}

export function useImageDelete() {
  return useMutation({
    mutationFn: (url: string) => storageApi.deleteImage(url),
  });
}

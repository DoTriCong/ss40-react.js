import apiClient from './api';

export interface UploadResponse {
  url: string;
  public_id: string;
}

export const uploadApi = {
  uploadImage: (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('image', file);
    
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }).then(res => res.data);
  },
  
  deleteImage: (publicId: string): Promise<void> =>
    apiClient.delete(`/upload/${publicId}`).then(() => {}),
};
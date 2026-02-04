import React, { useState } from 'react';
import { Upload, Modal, Button, message, Card, Tooltip } from 'antd';
import type { UploadFile, RcFile } from 'antd/es/upload/interface';
import { PlusOutlined, StarOutlined, StarFilled } from '@ant-design/icons';
import type { MosqueImage } from '../types/types.utils';
import { v4 as uuidv4 } from 'uuid';

interface MosqueImageGalleryProps {
  images: MosqueImage[];
  onImagesChange: (images: MosqueImage[]) => void;
}

const MosqueImageGallery: React.FC<MosqueImageGalleryProps> = ({
  images,
  onImagesChange,
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');
  const [fileList, setFileList] = useState<UploadFile[]>(
    images.map(img => ({
      uid: img.id,
      name: img.url.split('/').pop() || 'image',
      status: 'done',
      url: img.url,
    }))
  );

  const getBase64 = (file: RcFile): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1));
  };

  const beforeUpload = (file: RcFile) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
      return false;
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('Image must be smaller than 5MB!');
      return false;
    }

    // Create a preview immediately
    getBase64(file).then(url => {
      const newImage: MosqueImage = {
        id: uuidv4(),
        url: url,
        isCover: images.length === 0 // Make first image the cover by default
      };
      
      onImagesChange([...images, newImage]);
      setFileList(prev => [...prev, {
        uid: newImage.id,
        name: file.name,
        status: 'done',
        url: url,
      }]);
    });

    return false; // Prevent default upload behavior
  };

  const handleRemove = (file: UploadFile) => {
    const newImages = images.filter(img => img.id !== file.uid);
    onImagesChange(newImages);
    
    // If we removed the cover image, make the first remaining image the cover
    if (newImages.length > 0 && !newImages.some(img => img.isCover)) {
      newImages[0].isCover = true;
      onImagesChange([...newImages]);
    }
    
    return true;
  };

  const setCoverImage = (imageId: string) => {
    const newImages = images.map(img => ({
      ...img,
      isCover: img.id === imageId
    }));
    onImagesChange(newImages);
    message.success('Cover image updated');
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <>
      <Upload
        listType="picture-card"
        fileList={fileList}
        onPreview={handlePreview}
        beforeUpload={beforeUpload}
        onRemove={handleRemove}
        multiple
        showUploadList={{
          showPreviewIcon: true,
          showRemoveIcon: true,
        }}
      >
        {fileList.length >= 8 ? null : uploadButton}
      </Upload>

      {fileList.length > 0 && (
        <div style={{ marginTop: '16px' }}>
          <Card title="Set Cover Image" size="small">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {images.map((img) => (
                <div
                  key={img.id}
                  style={{ position: 'relative', cursor: 'pointer' }}
                  onClick={() => setCoverImage(img.id)}
                >
                  <img
                    src={img.url}
                    alt="mosque"
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      border: img.isCover ? '2px solid #1890ff' : '2px solid transparent'
                    }}
                  />
                  <Tooltip title={img.isCover ? 'Current cover image' : 'Set as cover image'}>
                    {img.isCover ? (
                      <StarFilled
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          color: '#1890ff',
                          fontSize: '16px',
                          filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))'
                        }}
                      />
                    ) : (
                      <StarOutlined
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          color: 'white',
                          fontSize: '16px',
                          filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))'
                        }}
                      />
                    )}
                  </Tooltip>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <img alt="example" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </>
  );
};

export default MosqueImageGallery;
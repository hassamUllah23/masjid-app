import React, { useState } from 'react';
import { Image } from 'antd';
import type { MosqueImage } from '../types/types.utils';

interface MosqueImageCarouselProps {
  images: MosqueImage[];
}

const MosqueImageCarousel: React.FC<MosqueImageCarouselProps> = ({ images }) => {
  return (
    <>
      <div style={{ width: '100%' }}>
        <Image.PreviewGroup>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
            gap: '8px',
            padding: '4px'
          }}>
            {images.map((image) => (
              <div
                key={image.id}
                style={{
                  position: 'relative',
                  aspectRatio: '1',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.02)'
                  }
                }}
              >
                <Image
                  src={image.url}
                  alt="Mosque"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(0,0,0,0.1)'
                  }}
                  preview={{
                    maskClassName: 'customize-mask',
                    mask: null
                  }}
                />
                {image.isCover && (
                  <div style={{
                    position: 'absolute',
                    top: '4px',
                    left: '4px',
                    background: 'rgba(24, 144, 255, 0.9)',
                    color: 'white',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: 500,
                    zIndex: 1
                  }}>
                    Cover
                  </div>
                )}
              </div>
            ))}
          </div>
        </Image.PreviewGroup>
      </div>
    </>
  );
};

export default MosqueImageCarousel;
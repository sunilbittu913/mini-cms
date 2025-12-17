import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Asset } from '../types/cms';

interface CMSImageProps {
  assetId: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}

export default function CMSImage({
  assetId,
  width,
  height,
  alt,
  className,
}: CMSImageProps) {
  const [asset, setAsset] = useState<Asset | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
        const res = await fetch(`${apiUrl}/assets/${assetId}`);
        
        if (!res.ok) {
          throw new Error('Failed to fetch asset');
        }
        
        const data: Asset = await res.json();
        setAsset(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load image');
      } finally {
        setLoading(false);
      }
    };

    if (assetId) {
      fetchAsset();
    }
  }, [assetId]);

  if (loading) {
    return (
      <div
        className={`bg-gray-200 animate-pulse ${className}`}
        style={{ width, height }}
      />
    );
  }

  if (error || !asset) {
    return (
      <div
        className={`bg-gray-100 flex items-center justify-center text-gray-400 ${className}`}
        style={{ width, height }}
      >
        <span>Image not found</span>
      </div>
    );
  }

  return (
    <Image
      src={asset.url}
      width={width}
      height={height}
      alt={alt}
      className={className}
    />
  );
}

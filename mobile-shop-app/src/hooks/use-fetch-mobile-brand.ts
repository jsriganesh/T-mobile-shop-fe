import { useEffect, useState } from 'react';
import { MOBILE_BRANDS } from '@/constants/mobileBrand';

export function useFetchMobileBrandScheme(
  type: 'Brand' | 'Model',
  brand?: string
) {
  const [mobileBrand, setMobileBrand] = useState<string[]>([]);
  const [mobileModel, setMobileModel] = useState<string[]>([]);

  useEffect(() => {
    const brands: string[] = MOBILE_BRANDS.map(item => item.brand);
    setMobileBrand(brands);
  }, []);

  useEffect(() => {
    if (type === 'Model' && brand) {
      const selectedBrand = MOBILE_BRANDS.find(
        item => item.brand === brand
      );
      console.log('selectedBrand', selectedBrand);

      setMobileModel(selectedBrand?.models ?? []);
    } else {
      setMobileModel([]);
    }
  }, [type, brand,mobileBrand]);
  return type === 'Brand' ? mobileBrand : mobileModel;
}
interface MobileBrand {
    id: string;
    brand: string;
    models: string[];
  }
  
  export const MOBILE_BRANDS: MobileBrand[] = [
    {
      id: 'apple',
      brand: 'Apple',
      models: [
        'iPhone 17 Pro Max',
        'iPhone 17 Pro',
        'iPhone 17',
        'iPhone 16 Pro Max',
        'iPhone 16 Pro',
        'iPhone 16 Plus',
        'iPhone 16',
        'iPhone 15 Pro Max',
        'iPhone 15 Pro',
        'iPhone 15 Plus',
        'iPhone 15',
        'iPhone 14 Pro Max',
        'iPhone 14 Pro',
        'iPhone 14 Plus',
        'iPhone 14',
        'iPhone 13 Pro Max',
        'iPhone 13 Pro',
        'iPhone 13',
        'iPhone 12',
        'iPhone 11',
        'iPhone SE'
      ]
    },
    {
      id: 'samsung',
      brand: 'Samsung',
      models: [
        'Galaxy S25 Ultra',
        'Galaxy S25+',
        'Galaxy S25',
        'Galaxy S24 Ultra',
        'Galaxy S24+',
        'Galaxy S24',
        'Galaxy S23 Ultra',
        'Galaxy S23+',
        'Galaxy S23',
        'Galaxy S22 Ultra',
        'Galaxy S22',
        'Galaxy Z Fold6',
        'Galaxy Z Flip6',
        'Galaxy Z Fold5',
        'Galaxy Z Flip5',
        'Galaxy A56',
        'Galaxy A55',
        'Galaxy A36',
        'Galaxy A35',
        'Galaxy A26',
        'Galaxy A25',
        'Galaxy M56',
        'Galaxy M55',
        'Galaxy M35',
        'Galaxy M15'
      ]
    },
    {
      id: 'vivo',
      brand: 'Vivo',
      models: [
        'X200 Pro',
        'X200',
        'X100 Pro',
        'X100',
        'V50',
        'V40 Pro',
        'V40',
        'V30 Pro',
        'V30',
        'V29',
        'T4',
        'T3 Ultra',
        'T3 Pro',
        'T3',
        'Y300',
        'Y200',
        'Y100',
        'Y58',
        'Y28',
        'Y18'
      ]
    },
    {
      id: 'oppo',
      brand: 'OPPO',
      models: [
        'Find X8 Pro',
        'Find X8',
        'Reno13 Pro',
        'Reno13',
        'Reno12 Pro',
        'Reno12',
        'Reno11 Pro',
        'Reno11',
        'F27 Pro+',
        'F27',
        'F25 Pro',
        'F23',
        'A5 Pro',
        'A3 Pro',
        'A3',
        'A60',
        'A59',
        'A58',
        'A38'
      ]
    },
    {
      id: 'oneplus',
      brand: 'OnePlus',
      models: [
        'OnePlus 13',
        'OnePlus 13R',
        'OnePlus 12',
        'OnePlus 12R',
        'OnePlus 11',
        'OnePlus 11R',
        'OnePlus 10 Pro',
        'OnePlus 10R',
        'OnePlus Nord 4',
        'OnePlus Nord CE4',
        'OnePlus Nord CE4 Lite',
        'OnePlus Nord 3',
        'OnePlus Nord CE3',
        'OnePlus Nord 2T'
      ]
    },
    {
      id: 'xiaomi',
      brand: 'Xiaomi',
      models: [
        'Xiaomi 15 Ultra',
        'Xiaomi 15',
        'Xiaomi 14 Ultra',
        'Xiaomi 14',
        'Xiaomi 13 Pro',
        'Redmi Note 14 Pro+',
        'Redmi Note 14 Pro',
        'Redmi Note 14',
        'Redmi Note 13 Pro+',
        'Redmi Note 13 Pro',
        'Redmi Note 13',
        'Redmi 14C',
        'Redmi 13C',
        'Redmi 12',
        'Redmi A4'
      ]
    },
    {
      id: 'poco',
      brand: 'POCO',
      models: [
        'POCO F7',
        'POCO F6 Pro',
        'POCO F6',
        'POCO F5',
        'POCO X7 Pro',
        'POCO X7',
        'POCO X6 Pro',
        'POCO X6',
        'POCO M7 Pro',
        'POCO M6 Pro',
        'POCO M6',
        'POCO C75',
        'POCO C65'
      ]
    },
    {
      id: 'realme',
      brand: 'Realme',
      models: [
        'GT 7 Pro',
        'GT 6',
        'GT 6T',
        'GT Neo 6',
        'Narzo 70 Pro',
        'Narzo 70',
        'Narzo 70x',
        'Narzo N65',
        '12 Pro+',
        '12 Pro',
        '12+',
        '12',
        '11 Pro+',
        '11 Pro',
        '11',
        'C75',
        'C65',
        'C55',
        'C53'
      ]
    },
    {
      id: 'motorola',
      brand: 'Motorola',
      models: [
        'Edge 60 Pro',
        'Edge 50 Ultra',
        'Edge 50 Pro',
        'Edge 50 Fusion',
        'Edge 40 Neo',
        'Razr 50 Ultra',
        'Razr 50',
        'Moto G85',
        'Moto G75',
        'Moto G64',
        'Moto G55',
        'Moto G45',
        'Moto G34',
        'Moto G24',
        'Moto E14'
      ]
    },
    {
      id: 'google',
      brand: 'Google',
      models: [
        'Pixel 9 Pro XL',
        'Pixel 9 Pro',
        'Pixel 9',
        'Pixel 8 Pro',
        'Pixel 8',
        'Pixel 8a',
        'Pixel 7 Pro',
        'Pixel 7',
        'Pixel 7a',
        'Pixel 6 Pro',
        'Pixel 6a'
      ]
    },
    {
      id: 'nothing',
      brand: 'Nothing',
      models: [
        'Nothing Phone (3)',
        'Nothing Phone (2)',
        'Nothing Phone (2a) Plus',
        'Nothing Phone (2a)',
        'Nothing Phone (1)',
        'CMF Phone 2 Pro',
        'CMF Phone 1'
      ]
    },
    {
      id: 'infinix',
      brand: 'Infinix',
      models: [
        'GT 30 Pro',
        'GT 20 Pro',
        'Note 50 Pro',
        'Note 50',
        'Note 40 Pro',
        'Note 40',
        'Hot 50 Pro+',
        'Hot 50',
        'Hot 40 Pro',
        'Smart 9'
      ]
    },
    {
      id: 'tecno',
      brand: 'TECNO',
      models: [
        'Phantom V Fold2',
        'Phantom V Flip2',
        'Camon 40 Pro',
        'Camon 30 Pro',
        'Camon 30',
        'Spark 30 Pro',
        'Spark 30',
        'Pova 6 Pro',
        'Pova 6',
        'Pop 9'
      ]
    },
    {
      id: 'asus',
      brand: 'ASUS',
      models: [
        'ROG Phone 9 Pro',
        'ROG Phone 9',
        'ROG Phone 8 Pro',
        'ROG Phone 8',
        'Zenfone 11 Ultra',
        'Zenfone 10'
      ]
    },
    {
      id: 'nokia',
      brand: 'Nokia',
      models: [
        'Nokia G42',
        'Nokia G22',
        'Nokia C32',
        'Nokia C22',
        'Nokia C12',
        'Nokia XR21'
      ]
    },
    {
      id: 'huawei',
      brand: 'Huawei',
      models: [
        'Pura 70 Ultra',
        'Pura 70 Pro',
        'Pura 70',
        'Mate 60 Pro',
        'Mate X5',
        'Nova 12 Pro',
        'Nova 12'
      ]
    },
    {
      id: 'honor',
      brand: 'HONOR',
      models: [
        'Magic7 Pro',
        'Magic6 Pro',
        'Magic V3',
        '200 Pro',
        '200',
        'X9c',
        'X9b',
        'X8b',
        'X7b',
        'X6b'
      ]
    },
    {
      id: 'itel',
      brand: 'itel',
      models: [
        'S25 Ultra',
        'S25',
        'S24',
        'P65',
        'P55',
        'A80',
        'A70',
        'A60'
      ]
    }
  ];
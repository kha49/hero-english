// Animal and Object Quiz Utilities
// Provides data and utilities for Animals and Objects quizzes

// Import all animal images
import monkeyImg from '../assets/images/Con vật/con khỉ.jpg';
import goatImg from '../assets/images/Con vật/con dê.jpg';
import catImg from '../assets/images/Con vật/con mèo.jpg';
import buffaloImg from '../assets/images/Con vật/con trâu.jpg';
import horseImg from '../assets/images/Con vật/con ngựa.png';
import fishImg from '../assets/images/Con vật/con cá.png';
import dragonImg from '../assets/images/Con vật/con rồng.png';
import tigerImg from '../assets/images/Con vật/con hổ.png';
import dinosaurImg from '../assets/images/Con vật/con khủng long.png';
import dragonflyImg from '../assets/images/Con vật/con chuồn chuồn.jpg';
import snakeImg from '../assets/images/Con vật/con rắn.png';
import antImg from '../assets/images/Con vật/con kiến.jpg';
import elephantImg from '../assets/images/Con vật/con voi.jpg';
import duckImg from '../assets/images/Con vật/con vịt.jpg';
import dogImg from '../assets/images/Con vật/con chó.jpg';
import pigImg from '../assets/images/Con vật/con lợn.jpg';
import chickenImg from '../assets/images/Con vật/con gà.jpg';

// Import all object images
import magnifyingGlassImg from '../assets/images/Đồ vật/kính lúp.webp';
import rulerImg from '../assets/images/Đồ vật/thước kẻ.jpg';
import pencilImg from '../assets/images/Đồ vật/bút chì.png';
import bookImg from '../assets/images/Đồ vật/quyển sách.png';
import excavatorImg from '../assets/images/Đồ vật/máy xúc.jpg';
import bicycleImg from '../assets/images/Đồ vật/xe đạp.jpg';
import carImg from '../assets/images/Đồ vật/ô tô.png';
import motorcycleImg from '../assets/images/Đồ vật/xe máy.jpg';
import headphonesImg from '../assets/images/Đồ vật/Tai nghe.jpg';
import gasStoveImg from '../assets/images/Đồ vật/bếp ga.png';
import bedImg from '../assets/images/Đồ vật/Cái giường.jpg';
import lightBulbImg from '../assets/images/Đồ vật/bóng đèn.jpg';
import riceCookerImg from '../assets/images/Đồ vật/nồi cơm điện.webp';
import washingMachineImg from '../assets/images/Đồ vật/máy giặt.webp';
import phoneImg from '../assets/images/Đồ vật/điện thoại.jpg';
import computerImg from '../assets/images/Đồ vật/máy vi tính.jpg';
import airConditionerImg from '../assets/images/Đồ vật/Điều hoà.jpg';
import televisionImg from '../assets/images/Đồ vật/Ti vi.jpg';
import refrigeratorImg from '../assets/images/Đồ vật/Tủ lạnh.jpg';
import tableImg from '../assets/images/Đồ vật/Cái bàn.png';
import chairImg from '../assets/images/Đồ vật/Cái ghế.png';

export const ANIMALS = [
  {
    image: monkeyImg,
    names: {
      en: 'monkey',
      vi: 'khỉ',
      ru: 'обезьяна',
      zh: '猴子'
    }
  },
  {
    image: goatImg,
    names: {
      en: 'goat',
      vi: 'dê',
      ru: 'коза',
      zh: '山羊'
    }
  },
  {
    image: catImg,
    names: {
      en: 'cat',
      vi: 'mèo',
      ru: 'кошка',
      zh: '猫'
    }
  },
  {
    image: buffaloImg,
    names: {
      en: 'buffalo',
      vi: 'trâu',
      ru: 'буйвол',
      zh: '水牛'
    }
  },
  {
    image: horseImg,
    names: {
      en: 'horse',
      vi: 'ngựa',
      ru: 'лошадь',
      zh: '马'
    }
  },
  {
    image: fishImg,
    names: {
      en: 'fish',
      vi: 'cá',
      ru: 'рыба',
      zh: '鱼'
    }
  },
  {
    image: dragonImg,
    names: {
      en: 'dragon',
      vi: 'rồng',
      ru: 'дракон',
      zh: '龙'
    }
  },
  {
    image: tigerImg,
    names: {
      en: 'tiger',
      vi: 'hổ',
      ru: 'тигр',
      zh: '老虎'
    }
  },
  {
    image: dinosaurImg,
    names: {
      en: 'dinosaur',
      vi: 'khủng long',
      ru: 'динозавр',
      zh: '恐龙'
    }
  },
  {
    image: dragonflyImg,
    names: {
      en: 'dragonfly',
      vi: 'chuồn chuồn',
      ru: 'стрекоза',
      zh: '蜻蜓'
    }
  },
  {
    image: snakeImg,
    names: {
      en: 'snake',
      vi: 'rắn',
      ru: 'змея',
      zh: '蛇'
    }
  },
  {
    image: antImg,
    names: {
      en: 'ant',
      vi: 'kiến',
      ru: 'муравей',
      zh: '蚂蚁'
    }
  },
  {
    image: elephantImg,
    names: {
      en: 'elephant',
      vi: 'voi',
      ru: 'слон',
      zh: '大象'
    }
  },
  {
    image: duckImg,
    names: {
      en: 'duck',
      vi: 'vịt',
      ru: 'утка',
      zh: '鸭子'
    }
  },
  {
    image: dogImg,
    names: {
      en: 'dog',
      vi: 'chó',
      ru: 'собака',
      zh: '狗'
    }
  },
  {
    image: pigImg,
    names: {
      en: 'pig',
      vi: 'lợn',
      ru: 'свинья',
      zh: '猪'
    }
  },
  {
    image: chickenImg,
    names: {
      en: 'chicken',
      vi: 'gà',
      ru: 'курица',
      zh: '鸡'
    }
  }
];

export const OBJECTS = [
  {
    image: magnifyingGlassImg,
    names: {
      en: 'magnifying glass',
      vi: 'kính lúp',
      ru: 'лупа',
      zh: '放大镜'
    }
  },
  {
    image: rulerImg,
    names: {
      en: 'ruler',
      vi: 'thước kẻ',
      ru: 'линейка',
      zh: '尺子'
    }
  },
  {
    image: pencilImg,
    names: {
      en: 'pencil',
      vi: 'bút chì',
      ru: 'карандаш',
      zh: '铅笔'
    }
  },
  {
    image: bookImg,
    names: {
      en: 'book',
      vi: 'quyển sách',
      ru: 'книга',
      zh: '书'
    }
  },
  {
    image: excavatorImg,
    names: {
      en: 'excavator',
      vi: 'máy xúc',
      ru: 'экскаватор',
      zh: '挖掘机'
    }
  },
  {
    image: bicycleImg,
    names: {
      en: 'bicycle',
      vi: 'xe đạp',
      ru: 'велосипед',
      zh: '自行车'
    }
  },
  {
    image: carImg,
    names: {
      en: 'car',
      vi: 'ô tô',
      ru: 'автомобиль',
      zh: '汽车'
    }
  },
  {
    image: motorcycleImg,
    names: {
      en: 'motorcycle',
      vi: 'xe máy',
      ru: 'мотоцикл',
      zh: '摩托车'
    }
  },
  {
    image: headphonesImg,
    names: {
      en: 'headphones',
      vi: 'tai nghe',
      ru: 'наушники',
      zh: '耳机'
    }
  },
  {
    image: gasStoveImg,
    names: {
      en: 'gas stove',
      vi: 'bếp ga',
      ru: 'газовая плита',
      zh: '燃气灶'
    }
  },
  {
    image: bedImg,
    names: {
      en: 'bed',
      vi: 'cái giường',
      ru: 'кровать',
      zh: '床'
    }
  },
  {
    image: lightBulbImg,
    names: {
      en: 'light bulb',
      vi: 'bóng đèn',
      ru: 'лампочка',
      zh: '灯泡'
    }
  },
  {
    image: riceCookerImg,
    names: {
      en: 'rice cooker',
      vi: 'nồi cơm điện',
      ru: 'рисоварка',
      zh: '电饭煲'
    }
  },
  {
    image: washingMachineImg,
    names: {
      en: 'washing machine',
      vi: 'máy giặt',
      ru: 'стиральная машина',
      zh: '洗衣机'
    }
  },
  {
    image: phoneImg,
    names: {
      en: 'phone',
      vi: 'điện thoại',
      ru: 'телефон',
      zh: '电话'
    }
  },
  {
    image: computerImg,
    names: {
      en: 'computer',
      vi: 'máy vi tính',
      ru: 'компьютер',
      zh: '电脑'
    }
  },
  {
    image: airConditionerImg,
    names: {
      en: 'air conditioner',
      vi: 'điều hòa',
      ru: 'кондиционер',
      zh: '空调'
    }
  },
  {
    image: televisionImg,
    names: {
      en: 'television',
      vi: 'ti vi',
      ru: 'телевизор',
      zh: '电视'
    }
  },
  {
    image: refrigeratorImg,
    names: {
      en: 'refrigerator',
      vi: 'tủ lạnh',
      ru: 'холодильник',
      zh: '冰箱'
    }
  },
  {
    image: tableImg,
    names: {
      en: 'table',
      vi: 'cái bàn',
      ru: 'стол',
      zh: '桌子'
    }
  },
  {
    image: chairImg,
    names: {
      en: 'chair',
      vi: 'cái ghế',
      ru: 'стул',
      zh: '椅子'
    }
  }
];

// Generate random question for animals or objects
export const generateQuestion = (type, language) => {
  const items = type === 'animals' ? ANIMALS : OBJECTS;
  const correctItem = items[Math.floor(Math.random() * items.length)];

  // Generate 4 options: 1 correct + 3 wrong
  const options = [correctItem];
  const wrongItems = items.filter(item => item !== correctItem);

  // Shuffle wrong items and take 3
  const shuffledWrong = wrongItems.sort(() => Math.random() - 0.5).slice(0, 3);
  options.push(...shuffledWrong);

  // Shuffle options
  const shuffledOptions = options.sort(() => Math.random() - 0.5);

  return {
    image: correctItem.image,
    correct: correctItem.names[language],
    options: shuffledOptions.map(option => option.names[language])
  };
};

// Get item name by language
export const getItemName = (item, language) => {
  return item.names[language];
};
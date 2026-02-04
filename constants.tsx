
import { ColorOption, ColorId } from './types';

/**
 * ASSET LIST / 图片清单
 * 
 * | 文件名 | 用途 | 建议比例 |
 * | :--- | :--- | :--- |
 * | /images/scene-white.jpg | 白色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-cream.jpg | 奶油色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-beige.jpg | 米色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-naturalle.jpg | 原木色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-taupe.jpg | 灰褐色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-mokka.jpg | 摩卡色系地板室内实景 | 4:3 或 16:9 |
 * | /images/scene-grey.jpg | 灰色系地板室内实景 | 4:3 或 16:9 |
 * | /images/swatch-white.jpg | 白色地板材质圆样 | 1:1 |
 * | /images/swatch-cream.jpg | 奶油色地板材质圆样 | 1:1 |
 * | /images/swatch-beige.jpg | 米色地板材质圆样 | 1:1 |
 * | /images/swatch-naturalle.jpg | 原木色地板材质圆样 | 1:1 |
 * | /images/swatch-taupe.jpg | 灰褐色地板材质圆样 | 1:1 |
 * | /images/swatch-mokka.jpg | 摩卡色地板材质圆样 | 1:1 |
 * | /images/swatch-grey.jpg | 灰色地板材质圆样 | 1:1 |
 * | /images/logo.jpg | 品牌Logo (可选) | 任意 |
 */

export const COLOR_OPTIONS: ColorOption[] = [
  {
    id: ColorId.WHITE,
    name: 'White',
    scenePath: '/images/scene-white.jpg',
    swatchPath: '/images/swatch-white.jpg'
  },
  {
    id: ColorId.CREAM,
    name: 'Cream',
    scenePath: '/images/scene-cream.jpg',
    swatchPath: '/images/swatch-cream.jpg'
  },
  {
    id: ColorId.BEIGE,
    name: 'Beige',
    scenePath: '/images/scene-beige.jpg',
    swatchPath: '/images/swatch-beige.jpg'
  },
  {
    id: ColorId.NATURALLE,
    name: 'Naturalle',
    scenePath: '/images/scene-naturalle.jpg',
    swatchPath: '/images/swatch-naturalle.jpg'
  },
  {
    id: ColorId.TAUPE,
    name: 'Taupe',
    scenePath: '/images/scene-taupe.jpg',
    swatchPath: '/images/swatch-taupe.jpg'
  },
  {
    id: ColorId.MOKKA,
    name: 'Mokka',
    scenePath: '/images/scene-mokka.jpg',
    swatchPath: '/images/swatch-mokka.jpg'
  },
  {
    id: ColorId.GREY,
    name: 'Grey',
    scenePath: '/images/scene-grey.jpg',
    swatchPath: '/images/swatch-grey.jpg'
  }
];

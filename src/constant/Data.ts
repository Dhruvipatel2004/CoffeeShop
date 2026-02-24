import { ImageSourcePropType } from 'react-native';

export interface Coffee {
    id: string;
    name: string;
    type: string;
    price: string;
    rating: number;
    image: ImageSourcePropType;
    description: string;
}

export const CATEGORIES = ['All Coffee', 'Machiato', 'Latte', 'Americano', 'Cappuccino'];

export const COFFEE_LIST: Coffee[] = [
  {
    id: '1',
    name: 'Caffe Mocha',
    type: 'Ice/Hot',
    price: '4.53',
    rating: 4.8,
    image: require('../assets/images/coffee/2.png'),
    description:
      'A cappuccino is an approximately 150 ml beverage with espresso and milk.',
  },
  {
    id: '2',
    name: 'Flat White',
    type: 'Espresso',
    price: '3.53',
    rating: 4.8,
    image: require('../assets/images/coffee/3.png'),
    description:
      'A flat white is espresso with microfoam steamed milk.',
  },
  {
    id: '3',
    name: 'Caramel Macchiato',
    type: 'Caramel',
    price: '5.20',
    rating: 4.9,
    image: require('../assets/images/coffee/5.png'),
    description:
      'Fresh steamed milk with vanilla syrup and caramel drizzle.',
  },
  {
    id: '4',
    name: 'Iced Americano',
    type: 'Ice/Hot',
    price: '3.90',
    rating: 4.7,
    image: require('../assets/images/coffee/4.png'),
    description:
      'Espresso shots with cold water served over ice.',
  },
];

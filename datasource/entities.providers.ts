import { DataSource } from 'typeorm';
import { Categories } from './entities/categories.entity';

export const entitiesProviders = [
  {
    provide: 'CATEGORIES_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Categories),
    inject: ['DATA_SOURCE'],
  },
];

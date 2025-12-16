import { DataSource } from 'typeorm';
import { Categories } from './entities/categories.entity';
import { Articles } from './entities/articles.entity';
import { Users } from './entities/user.entity';

export const entitiesProviders = [
  {
    provide: 'USER_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Users),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'CATEGORIES_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Categories),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'ARTICLES_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Articles),
    inject: ['DATA_SOURCE'],
  },
];

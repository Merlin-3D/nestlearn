import Datasource from './data.source';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      return Datasource.initialize();
    },
  },
];

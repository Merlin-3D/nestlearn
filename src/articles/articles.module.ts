import { Module } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticlesController } from './articles.controller';
import { entitiesProviders } from 'datasource/entities.providers';
import { DatabaseModule } from 'datasource/database.module';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    DatabaseModule,
    MulterModule.register({
      dest: './upload',
    }),
  ],
  providers: [...entitiesProviders, ArticlesService],
  controllers: [ArticlesController],
})
export class ArticlesModule {}

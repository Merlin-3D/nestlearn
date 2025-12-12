import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { entitiesProviders } from 'datasource/entities.providers';
import { DatabaseModule } from 'datasource/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [...entitiesProviders, CategoriesService],
  controllers: [CategoriesController],
})
export class CategoriesModule {}

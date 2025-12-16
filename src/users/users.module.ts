import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { DatabaseModule } from 'datasource/database.module';
import { entitiesProviders } from 'datasource/entities.providers';

@Module({
  imports: [DatabaseModule],
  providers: [...entitiesProviders, UsersService],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}

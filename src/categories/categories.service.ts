import { Inject, Injectable } from '@nestjs/common';
import { CreateCategorieDto } from 'datasource/DTO/create-cat.dto';
import { Categories } from 'datasource/entities/categories.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @Inject('CATEGORIES_REPOSITORY')
    private categoriesRepository: Repository<Categories>,
  ) {}

  async findAll(): Promise<Categories[]> {
    return this.categoriesRepository.find();
  }

  async createCategory(category: CreateCategorieDto): Promise<Categories> {
    return await this.categoriesRepository.save({
      label: category.label,
    });
  }
}

import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Categories } from 'datasource/entities/categories.entity';
import { ZodValidationPipe } from 'pipes/zod-validation-pipe';
import { createCategoriesSchema } from 'pipes/categorie-schema';
import { CreateCategorieDto } from 'datasource/DTO/create-cat.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get()
  async findAll(): Promise<Categories[]> {
    return await this.categoriesService.findAll();
  }

  @Post()
  @UsePipes(new ZodValidationPipe(createCategoriesSchema))
  async create(
    @Body() createCategorieDto: CreateCategorieDto,
  ): Promise<Categories> {
    return await this.categoriesService.createCategory(createCategorieDto);
  }
}

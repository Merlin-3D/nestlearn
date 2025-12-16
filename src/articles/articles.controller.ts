import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { Articles } from 'datasource/entities/articles.entity';
import { ZodValidationPipe } from 'pipes/zod-validation-pipe';
import { createArticlesSchema } from 'pipes/article-schema';
import { CreateArticleDto } from 'datasource/DTO/create-article.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('articles')
export class ArticlesController {
  constructor(private articlesService: ArticlesService) {}

  @Get()
  async findAll(): Promise<Articles[]> {
    return await this.articlesService.findArticles();
  }

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async createArticle(
    @Body(new ZodValidationPipe(createArticlesSchema))
    createArticleDto: CreateArticleDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<Articles> {
    return await this.articlesService.createArticle(createArticleDto, file);
  }

  @Delete(':id')
  async deleteArticle(@Param() params: any): Promise<any> {
    return await this.articlesService.deleteArticle(params.id);
  }
}

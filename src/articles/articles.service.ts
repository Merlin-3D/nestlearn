import { Inject, Injectable } from '@nestjs/common';
import { CreateArticleDto } from 'datasource/DTO/create-article.dto';
import { Articles } from 'datasource/entities/articles.entity';
import { Repository } from 'typeorm';
import * as path from 'path';

@Injectable()
export class ArticlesService {
  constructor(
    @Inject('ARTICLES_REPOSITORY')
    private articlesRepository: Repository<Articles>,
  ) {}

  async findArticles(): Promise<Articles[]> {
    return this.articlesRepository.find({
      relations: {
        category: true,
      },
    });
  }

  async createArticle(
    article: CreateArticleDto,
    file?: Express.Multer.File,
  ): Promise<Articles> {
    let fileName = '';

    if (file) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      fileName = `${file?.filename}${path.extname(file.originalname)}`;
    }

    return await this.articlesRepository.save({
      title: article.title,
      description: article.description,
      categoryId: article.categoryId,
      coverImage: fileName,
    });
  }

  async deleteArticle(articleId: string): Promise<any> {
    return await this.articlesRepository.delete(articleId);
  }
}

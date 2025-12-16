import { MigrationInterface, QueryRunner } from 'typeorm';

export class Articles1765576483167 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "articles" ("id" UUID PRIMARY KEY DEFAULT gen_random_uuid(), "title" VARCHAR(250) NOT NULL, "description" VARCHAR(250) NULL, "cover_image" VARCHAR(250) NULL, "category_id" UUID NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now())`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "articles"`);
  }
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class Users1765692773511 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "users" ("id" UUID PRIMARY KEY DEFAULT gen_random_uuid(), "username" VARCHAR(250) NOT NULL, "email" VARCHAR(250) NOT NULL UNIQUE, "password" VARCHAR(250) NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now())`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "users"`);
  }
}

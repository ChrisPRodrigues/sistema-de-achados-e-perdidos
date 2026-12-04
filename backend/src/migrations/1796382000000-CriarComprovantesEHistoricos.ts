import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CriarComprovantesEHistoricos1796382000000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "comprovantes" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "objeto_id" uuid NOT NULL,
        "descricao" text NOT NULL,
        "dataRegistro" timestamptz NOT NULL,

        CONSTRAINT "PK_comprovantes"
          PRIMARY KEY ("id"),

        CONSTRAINT "FK_comprovantes_objeto"
          FOREIGN KEY ("objeto_id")
          REFERENCES "objetos" ("id")
          ON DELETE RESTRICT
      );
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_comprovantes_objeto_id"
      ON "comprovantes" ("objeto_id");
    `);

    await queryRunner.query(`
      CREATE TABLE "historicos" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "objeto_id" uuid NOT NULL,
        "acao" text NOT NULL,
        "data" timestamptz NOT NULL,
        "observacao" text,

        CONSTRAINT "PK_historicos"
          PRIMARY KEY ("id"),

        CONSTRAINT "FK_historicos_objeto"
          FOREIGN KEY ("objeto_id")
          REFERENCES "objetos" ("id")
          ON DELETE RESTRICT
      );
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_historicos_objeto_id"
      ON "historicos" ("objeto_id");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "historicos";
    `);

    await queryRunner.query(`
      DROP TABLE "comprovantes";
    `);
  }
}
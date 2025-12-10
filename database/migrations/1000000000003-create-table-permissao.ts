import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTablePermissao1000000000006 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
       CREATE TABLE public.tb_permissao
        (
            id 				SERIAL PRIMARY KEY,
            perfil_id 		INT REFERENCES tb_perfis(id),
            acao 			varchar(255)
        );
      `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TABLE public.tb_permissao;`
    )
  }

}

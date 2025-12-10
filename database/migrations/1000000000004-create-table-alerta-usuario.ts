import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableAlertaUsuario1000000000004 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
       CREATE TABLE public.tb_alerta_usuario
        (
            id 				SERIAL 			PRIMARY KEY,
            descricao 		varchar(1000) 	NULL,
            detalhes 		varchar(4000) 	NULL,
            tipo 			varchar(100) 	NOT NULL,
            titulo 			varchar(50) 	NOT NULL,
            progresso 		integer 		NULL,
            is_sucesso 		BOOLEAN 		NULL,
            is_lido 		BOOLEAN 		NOT NULL DEFAULT false,
            matricula 		varchar(100) 	NOT NULL,
            data_criacao 	timestamp(0) 	NOT NULL default CURRENT_TIMESTAMP,
            usuario_id 		BIGINT 			NULL
        );
      `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TABLE public.tb_alerta_usuario;`
    )
  }

}

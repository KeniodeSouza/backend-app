import { MigrationInterface, QueryRunner } from "typeorm"

export class CreateTableUsuarios1000000000002 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE public.tb_usuarios (
                id 				bigserial 		NOT NULL,
                nome 			varchar(100) 	NOT NULL,
                email 			varchar(100) 	NOT NULL,
                matricula 		varchar(100) 	NOT NULL,
                telefone 		varchar(20) 	NULL,
                uor 			varchar(20) 	NULL,
                ativo 			BOOLEAN 		NOT NULL DEFAULT true,
                dependencia_id 	BIGINT 			NULL,
                perfil_id 		BIGINT 			NOT NULL,
                data_criacao 	timestamp(0) 	NOT NULL default CURRENT_TIMESTAMP,
                CONSTRAINT tb_usuarios_pkey PRIMARY KEY (id),
                CONSTRAINT fk_perfil FOREIGN KEY(perfil_id) REFERENCES tb_perfis(id)
            );`,
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DROP TABLE public.tb_usuarios;`,
        )
    }

}

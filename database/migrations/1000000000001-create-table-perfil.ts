import { MigrationInterface, QueryRunner } from "typeorm"

export class CreateTablePerfil1000000000001 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE public.tb_perfis (
                id 				bigserial NOT NULL,
                nome 			varchar(100) NOT NULL,
                descricao 		varchar(500) NOT NULL,
                data_criacao 	timestamp(0) NOT NULL default CURRENT_TIMESTAMP,
                CONSTRAINT tb_perfis_pkey PRIMARY KEY (id)
            );`,
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DROP TABLE public.tb_perfis;`,
        )
    }

}

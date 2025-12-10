import { MigrationInterface, QueryRunner } from "typeorm"

export class InsertPerfis1000000000005 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO tb_perfis(id, nome, descricao, data_criacao) VALUES 
            (1, 'Administrador','Acesso admin', CURRENT_TIMESTAMP);
            (2, 'Suporte','Suporte', CURRENT_TIMESTAMP),
            (3, 'Técnico','Técnico', CURRENT_TIMESTAMP),
            (4, 'Gerente','Criar e gerenciar solicitações', CURRENT_TIMESTAMP),
            `,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DELETE FROM tb_perfis;`,
        )
    }
    
}

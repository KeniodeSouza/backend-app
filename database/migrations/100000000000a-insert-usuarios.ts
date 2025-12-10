import { MigrationInterface, QueryRunner } from "typeorm"

export class InsertUsuarios1000000000004 implements MigrationInterface {

    /**
     * 1, 'Colaborador'
     * 2, 'Suporte Telefonia'
     * 3, 'Técnico Telefonia'
     * 4, 'Solicitante'
     * 5, 'Administrador'
     */
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO tb_usuarios(nome, email, matricula, telefone, perfil_id, uor, dependencia_id, data_criacao) VALUES 
            ('Colaborador Teste 1', 'admin1-teste@bbts.com.br', 'f1234561', '61911112222', 1, '21916', 1, CURRENT_TIMESTAMP),
            ('Colaborador Teste 2', 'admin2-teste@bbts.com.br', 'f1234562', '61921112222', 1, '21916', 1, CURRENT_TIMESTAMP),

            ('Suporte Telefonia 1', 'suporte1-teste@bbts.com.br', 'c1234565', '61951112222', 2, '21916', 1, CURRENT_TIMESTAMP),
            ('Suporte Telefonia 2', 'suporte2-teste@bbts.com.br', 'c1234566', '61961112222', 2, '21916', 1, CURRENT_TIMESTAMP),
            
            ('Técnico Telefonia 1', 'tecnico1-teste@bbts.com.br', 'c1234567', '61971112222', 3, '21916', 1, CURRENT_TIMESTAMP),
            ('Técnico Telefonia 2', 'tecnico2-teste@bbts.com.br', 'c1234568', '61981112222', 3, '21916', 1, CURRENT_TIMESTAMP),

            ('Solicitante 1', 'solicitante1-teste@bbts.com.br', 'f1234563', '61811112222', 4, '21916', 1, CURRENT_TIMESTAMP),
            ('Solicitante 2', 'solicitante2-teste@bbts.com.br', 'f1234564', '61821112222', 4, '21916', 1, CURRENT_TIMESTAMP),

            ('Administrador Teste 1', 'admin1-teste@bbts.com.br', 'c1234561', '61911112222', 5, '21916', 1, CURRENT_TIMESTAMP),
            ('Administrador Teste 2', 'admin2-teste@bbts.com.br', 'c1234562', '61921112222', 5, '21916', 1, CURRENT_TIMESTAMP),
            ('Administrador Teste 3', 'admin3-teste@bbts.com.br', 'c1234563', '61931112222', 5, '21916', 1, CURRENT_TIMESTAMP),
            ('Administrador Teste 4', 'admin4-teste@bbts.com.br', 'c1234564', '61941112222', 5, '21916', 1, CURRENT_TIMESTAMP);
            `,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DELETE FROM tb_usuarios;`,
        )
    }
    
}

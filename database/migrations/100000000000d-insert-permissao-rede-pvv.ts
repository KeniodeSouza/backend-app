import { MigrationInterface, QueryRunner } from "typeorm";

export class InsertPermissaoRedePvv1000000000008 implements MigrationInterface {

  /**
   * 1, 'Colaborador'
   * 2, 'Suporte Telefonia'
   * 3, 'Técnico Telefonia'
   * 4, 'Solicitante'
   * 5, 'Administrador'
   */
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
       INSERT INTO tb_permissao (perfil_id, acao) VALUES
        (2, 'menu.telefonia.rede-pvv'),
        (5, 'menu.telefonia.rede-pvv');
      `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM tb_permissao 
      WHERE (perfil_id = 2 AND acao = 'menu.telefonia.rede-pvv')
        OR (perfil_id = 5 AND acao = 'menu.telefonia.rede-pvv');
    `);
  }


}

import { MigrationInterface, QueryRunner } from "typeorm";

export class InserirPermissao1000000000007 implements MigrationInterface {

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
        (1, 'geral.login'),
        
        (2, 'geral.login'),
        (2, 'menu.cadastro.dependencia'),
        (2, 'menu.webphone.pesquisa-satisfacao'),
        (2, 'menu.webphone.dashboard'),
        (2, 'menu.webphone.parametros'),
        (2, 'menu.solicitacao'),
        (2, 'menu.solicitacao.servico'),
        (2, 'menu.solicitacao.tag'),
        (2, 'menu.telefonia.gateway'),
        (2, 'menu.telefonia.tronco'),
        (2, 'menu.telefonia.pabx-legados'),
        (2, 'menu.telefonia.fila-dac'),
        (2, 'menu.telefonia.ramais'),
        (2, 'menu.telefonia.ramais-lote'),
        (2, 'menu.telefonia.modo-restrito'),
        (2, 'menu.telefonia.click-to-call'),
        (2, 'menu.telefonia.audio-bidirecional'),
        (2, 'menu.telefonia.gravacoes'),

        (3, 'geral.login'),
        (3, 'menu.solicitacao'),

        (4, 'geral.login'),
        (4, 'menu.cadastro.dependencia'),
        (4, 'menu.solicitacao'),
        (4, 'menu.solicitacao.servico'),
        (4, 'menu.solicitacao.tag'),

        (5, 'geral.login'),
        (5, 'menu.cadastro.dependencia'),
        (5, 'menu.cadastro.usuario'),
        (5, 'menu.webphone.pesquisa-satisfacao'),
        (5, 'menu.webphone.dashboard'),
        (2, 'menu.webphone.parametros'),
        (5, 'menu.solicitacao'),
        (5, 'menu.solicitacao.servico'),
        (5, 'menu.solicitacao.tag'),
        (5, 'menu.telefonia.gateway'),
        (5, 'menu.telefonia.tronco'),
        (5, 'menu.telefonia.pabx-legados'),
        (5, 'menu.telefonia.fila-dac'),
        (5, 'menu.telefonia.ramais'),
        (5, 'menu.telefonia.ramais-lote'),
        (5, 'menu.telefonia.modo-restrito'),
        (5, 'menu.telefonia.click-to-call'),
        (5, 'menu.telefonia.audio-bidirecional'),
        (5, 'menu.telefonia.gravacoes'),
        (5, 'menu.suporte.monitoramento');
      `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM public.tb_permissao;`
    )
  }

}

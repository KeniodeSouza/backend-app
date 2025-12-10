import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { SolicitacaoAdapter } from "./adapter/solicitacao-servico/solicitacao.adapter";
import { DependenciaAdapter } from "./adapter/dependencia.adapter";
import { AtualizarDependenciaPagadoraRequest } from "src/controller/requests/atualizar-dependnecia-pagadora.request";


@Injectable()
export class SolicitacaoService {

  constructor(private solicitacaoAdapter: SolicitacaoAdapter,
              private dependenciaAdapter: DependenciaAdapter,
              private logService: LogService) { }

  public async listar(): Promise<any> {
    return await this.solicitacaoAdapter.listar();
  }

  public async listarTodos(page: number, perPage: number): Promise<any> {
    const solicitacaoList = await this.solicitacaoAdapter.listarTodos(page,perPage);

    let listaTemp = await Promise.all(
       solicitacaoList.lista.map(async (solicitacao: any) => {
            const usuario = await this.solicitacaoAdapter.retornarUsuarioPorMatricula(solicitacao.matricula);
            solicitacao.responsavel = usuario?.nome ?? 'Não encontrado'
            return solicitacao;
        })
    );

    solicitacaoList.lista = listaTemp.filter((item: any) => item !== null)
    return solicitacaoList;
  }

  public async listarPorFiltro(page: number, perPage: number, filtro: any): Promise<any> {
    if( !filtro.codOrigem && !filtro.dataInicio && !filtro.dataFim && !filtro.tag && !filtro.faseSituacao && !filtro.atendimento) {
      perPage = 999999; // Se não houver filtro, retorna todas as solicitações
      page = 1; // Inicia a página em 1
    }
    let solicitacaoList:any = await this.solicitacaoAdapter.listarPorFiltro(page,perPage, filtro);

    if(!filtro.uor && !filtro.dependencia && !filtro.prefixo && !filtro.sb){
      perPage = 999999;
      page = 1;
    }
    let dependenciaList:any = await this.dependenciaAdapter.retornaTodasDependenciaFiltrada(page, perPage, filtro.uor, null, (filtro.dependencia ? filtro.dependencia.toUpperCase() : null), filtro.prefixo, filtro.sb);

    type Dependencia = { prefixo: string;
                         sb: string;
                         uor: string;
                         descricao: string
                        };

    const dependenciasMap = new Map<number, Dependencia>(
      (dependenciaList.dependencias || []).map((dep: any) => [ Number(dep.id),
                                                               {prefixo: dep.prefixo, sb: dep.sb, uor: dep.uor, descricao: dep.descricao}
                                                             ])
    );

    let solicitacoesAtualizadas = await Promise.all(
      solicitacaoList.lista.map(async (solicitacao: any) => {
        let dependencia = dependenciasMap.get(Number(solicitacao.id_dependencia));
        if( !dependencia ){
          return null;
        }

        const usuario = await this.solicitacaoAdapter.retornarUsuarioPorMatricula(solicitacao.matricula);
        solicitacao.prefixo = dependencia.prefixo;
        solicitacao.sb = dependencia.sb,
        solicitacao.uor = dependencia.uor,
        solicitacao.nome_dependencia = dependencia.descricao,
        solicitacao.responsavel = usuario?.nome ?? 'Não encontrado'
        return solicitacao;
      })
    );

    // Filtra solicitações nulas e atualiza a lista e a paginação
    solicitacaoList.lista = solicitacoesAtualizadas.filter(Boolean);
    solicitacaoList.paginacao.total = solicitacaoList.lista.length;
    solicitacaoList.paginacao.total = (dependenciaList.total < solicitacaoList.paginacao.total) ? dependenciaList.total
                                                                                                : solicitacaoList.paginacao.total;
    return solicitacaoList;
  }

  public async listarById(id: number): Promise<any> {
    return await this.solicitacaoAdapter.listarById(id);
  }

  public async cadastrarSolicitacao(dados: any): Promise<any> {
    return await this.solicitacaoAdapter.cadastarSolicitacao(dados);
  }

  public async tipoAtendimento(): Promise<any> {
    return await this.solicitacaoAdapter.tipoAtendimento();
  }

  public async pendenciaByIdSolicitacao(idSolicitacao: number): Promise<any> {
    return await this.solicitacaoAdapter.pendenciaByIdSolicitacao(idSolicitacao);
  }

  public async buscaDadosDepenenciaPagadora(id: number): Promise<any> {
    return await this.solicitacaoAdapter.buscaDadosDepenenciaPagadora(id);
  }

  public async atualizarDependenciaPagadora(dados: AtualizarDependenciaPagadoraRequest): Promise<any> {
    dados.uor_pagadora = String(dados.uor_pagadora);
    return await this.solicitacaoAdapter.atualizarDependenciaPagadora(dados);
  }

}

import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { ServicoAdapter } from "./adapter/solicitacao-servico/servico.adapter";

@Injectable()
export class SolicitacaoServicoService {

  constructor(private servicoAdapter: ServicoAdapter, private logService: LogService) { }

  public async listarServicos(): Promise<any> {
    return await this.servicoAdapter.listarServicos();
  }

  public async listarServicosPorFiltro(page: number, perPage: number, filtro: any): Promise<any> {
    return await this.servicoAdapter.listarServicosPorFiltro(page,perPage, filtro);
  }

  public async buscarServicoPorId(id: number): Promise<any> {
    return await this.servicoAdapter.buscarServicoPorId(id);
  }

  public async cadastrarServico(dados: any): Promise<any> {
    return await this.servicoAdapter.cadastrarServico(dados);
  }

  public async atualizarServico(dados: any): Promise<any> {
    return await this.servicoAdapter.atualizarServico(dados);
  }

  public async encerrarServico(dados: any): Promise<any> {
    return await this.servicoAdapter.encerrarServico(dados);
  }

  /**
   *  Procedimentos de: Serviços Valores
   */
  public async listarServicosValoresPorServico(page: number, perPage: number, idServico: number): Promise<any> {
    return await this.servicoAdapter.listarServicosValoresPorServico(page, perPage, idServico);
  }

  public async buscarServicoValorPorId(id: number, idServico: number): Promise<any> {
    return await this.servicoAdapter.buscarServicoValorPorId(id, idServico);
  }

  public async cadastrarServicoValor(dados: any): Promise<any> {
    return await this.servicoAdapter.cadastrarServicoValor(dados);
  }

  public async inativarServicoValor(dados: any): Promise<any> {
    return await this.servicoAdapter.inativarServicoValor(dados);
  }

}

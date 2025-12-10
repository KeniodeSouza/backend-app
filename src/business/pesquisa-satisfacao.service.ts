
import { Injectable } from "@nestjs/common";
import { LogService, ValidacaoException } from "@bbts/teya-webservice-node-lib";
import { PesquisaSatisfacaoAdapter } from "./adapter/pesquisa-satisfacao.adapter";
import { PerguntaRequest } from "src/controller/requests/pergunta.request";
import { AvaliacaoPesquisaRequest } from "src/controller/requests/avaliacao-pesquisa.request";
import { RegistraUsuarioPesquisaRequest } from "src/controller/requests/registra-usuario-pesquisa.request";

@Injectable()
export class PesquisaSatisfacaoService {

  constructor(private pesquisaAdapter: PesquisaSatisfacaoAdapter, private logService: LogService) { }

  async listarServicos(): Promise<any> {
    return await this.pesquisaAdapter.pesquisaAvaliacao()
  }

  async retornarPesquisaAvaliacaoPorId(id: number) {
    return await this.pesquisaAdapter.retornarPesquisaAvaliacaoPorId(id);
  }

  async listarPerguntas() {
    return await this.pesquisaAdapter.listarPerguntas()
  }

  async listarPerguntasPorIdPesquisa(idPesquisa: number) {
    return await this.pesquisaAdapter.listarPerguntasPorIdPesquisa(idPesquisa);
  }

  async listarResposta(id: number) {
    return await this.pesquisaAdapter.listarResposta(id);
  }

  async registrarUsuarioPesquisa(registra: RegistraUsuarioPesquisaRequest) {
    return await this.pesquisaAdapter.registrarUsuarioPesquisa(registra);
  }

  async gravarResposta(avaliacaoResposta: any) {
    return await this.pesquisaAdapter.gravarResposta(avaliacaoResposta);
  }

  async gravarPergunta(pergunta: any) {
    return await this.pesquisaAdapter.gravarPergunta(pergunta);
  }

  async gravarAvaliacaoPesquisa(avaliacaoPesquisa: any) {
    return await this.pesquisaAdapter.gravarAvaliacaoPesquisa(avaliacaoPesquisa);

  }

  async editarPergunta(id: number, pergunta: PerguntaRequest) {
    return await this.pesquisaAdapter.editarPergunta(id, pergunta)

  }

  async editarPesquisa(id: number, avaliacaoPesquisa: AvaliacaoPesquisaRequest) {
    return await this.pesquisaAdapter.editarPesquisa(id, avaliacaoPesquisa)

  }

  async deletarPergunta(id: number) {
    return await this.pesquisaAdapter.deletarPergunta(id)
  }

  async deletarPesquisa(id: number) {
    return await this.pesquisaAdapter.deletarPesquisa(id);
  }
}

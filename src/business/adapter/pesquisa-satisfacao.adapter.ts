
import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { PerguntaRequest } from "src/controller/requests/pergunta.request";
import { AvaliacaoPesquisaRequest } from "src/controller/requests/avaliacao-pesquisa.request";
import { RegistraUsuarioPesquisaRequest } from "src/controller/requests/registra-usuario-pesquisa.request";

@Injectable()
export class PesquisaSatisfacaoAdapter {

  constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

  async pesquisaAvaliacao(): Promise<Resposta> {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + '/pesquisaAvaliacao';

    const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
    return resposta;
  }


  async retornarPesquisaAvaliacaoPorId(id: number): Promise<Resposta> {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/find/${id}`;
    return await this.conexaoAdapter.sendGet(url);
  }

  async listarPerguntas(): Promise<Resposta> {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + '/pesquisaAvaliacao/pergunta';
    return await this.conexaoAdapter.sendGet(url);

  }

  async listarPerguntasPorIdPesquisa(idPesquisa: number) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/pergunta/${idPesquisa}`;
    return await this.conexaoAdapter.sendGet(url);
  }

  async listarResposta(idPergunta: number) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/resposta/${idPergunta}`;
    return await this.conexaoAdapter.sendGet(url);
  }

  async registrarUsuarioPesquisa(registra: RegistraUsuarioPesquisaRequest) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/registaPesquisa/${registra.matricula}/${registra.idPesquisa}`;
    return await this.conexaoAdapter.sendPost(url);
  }

  async gravarResposta(avaliacaoResposta: any) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/resposta`;
    return await this.conexaoAdapter.sendPost(url, '', {}, avaliacaoResposta);
  }

  async gravarPergunta(pergunta: any) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/pergunta`;
    return await this.conexaoAdapter.sendPost(url, '', {}, pergunta);
  }

  async gravarAvaliacaoPesquisa(avaliacaoPesquisa: any) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao`;
    return await this.conexaoAdapter.sendPost(url, '', {}, avaliacaoPesquisa);
  }

  async editarPergunta(id: number, pergunta: PerguntaRequest) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/pergunta/${id}`;
    return await this.conexaoAdapter.sendPut(url, '', {}, pergunta);
  }

  async editarPesquisa(id: number, avaliacaoPesquisa: AvaliacaoPesquisaRequest) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/${id}`;
    return await this.conexaoAdapter.sendPut(url, '', {}, avaliacaoPesquisa);
  }

  async deletarPergunta(id: number) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/pergunta/${id}`;
    return await this.conexaoAdapter.sendDelete(url);
  }

  async deletarPesquisa(id: number) {
    const url = this.ambienteService.get('WEBPHONE_BACKEND') + `/pesquisaAvaliacao/${id}`;
    return await this.conexaoAdapter.sendDelete(url);
  }
}

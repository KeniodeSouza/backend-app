import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { CadastroRamalAudioBidirecionalRequest } from "src/controller/requests/ramal/cadastro.ramal.audiobidirecional";
import { PesquisaRamalAudioBidirecionalRequest } from "src/controller/requests/ramal/pesquisa.ramal.audiobidirecional.request";

@Injectable()
export class AudioBidirecionalAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async dispararMensagemVoz(request, $token): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/disparo/mensagem/audiobidirecional`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, $token, {}, request);
        return resposta.lista;
    }

    public async interromperMensagemVoz(ramal: string, mensagem: string, $token): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/interromper/mensagem/${mensagem}/audiobidirecional/${ramal}`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url, $token);
        return resposta.lista;
    }

    public async cadastroRamal(body: CadastroRamalAudioBidirecionalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, body);
        return resposta.lista;
    }

    public async atualizarRamal(id: string, body: CadastroRamalAudioBidirecionalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, body);
        return resposta.lista;
    }

    public async listarRamais(pagina: number, tamanho: number): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, { pagina, tamanho });

        return [resposta.lista, resposta.paginacao];
    }

    public async buscarPorUuid(uuid: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional/${uuid}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async excluirPorUuid(uuid: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional/${uuid}`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url);
        return resposta.lista;
    }

    public async buscarPorFiltro(pesquisa: PesquisaRamalAudioBidirecionalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/audiobidirecional/pesquisar`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, pesquisa);

        return [resposta.lista, resposta.paginacao];
    }
}
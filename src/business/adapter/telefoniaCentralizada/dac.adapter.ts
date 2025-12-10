import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class DacAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

    public async buscarPorFiltro(page: number, limit: number, id: string, nome: string, apelido: string, dominioUUID: any): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/dac/listar`;

        if (page) {
            url = url + "?page=" + page
        }

        if (limit) {
            url = url + "&limit=" + limit
        }

        if (id) {
            url = url + "&id=" + id
        }

        if (nome) {
            url = url + "&nome=" + nome
        }

        if (apelido) {
            url = url + "&apelido=" + apelido
        }

        if (dominioUUID) {
            url = url + "&dominioUUID=" + dominioUUID
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {});
        return [resposta.lista, resposta.paginacao];
    }

    public async excluirPorId(id: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/dac/delete/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url);
        return resposta.lista;
    }

    public async adicionarFila(body: any): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/dac/adicionar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, body);
        return resposta.lista;
    }

    public async atualizarFila(id: string, body: any): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/dac/atualizar/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, body);
        return resposta.lista;
    }

}
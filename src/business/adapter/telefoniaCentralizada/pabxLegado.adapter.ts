import { Injectable } from "@nestjs/common";
import { listarPabxLegadosRequest } from "src/controller/requests/pabx-legados/listar.pabx.legados.request";
import { CadastrareAtualizarPabxLegadosRequest } from "src/controller/requests/pabx-legados/cadastrar.pabx.legados.request";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class PabxLegadoAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async listarPabxLegados(dados: listarPabxLegadosRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO')+'/telefonia/pabx-legados/listar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return [resposta.lista, resposta.paginacao];
    }

    public async cadastrarPabxLegados(dados: CadastrareAtualizarPabxLegadosRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO')+'/telefonia/pabx-legados/cadastrar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }

    public async atualizarPabxLegados(dados: CadastrareAtualizarPabxLegadosRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO')+'/telefonia/pabx-legados/atualizar';

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta.lista;
    }

}
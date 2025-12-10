import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { CadastrarTagRequest, EditarTagRequest } from "src/controller/requests/gestao.tag.request";

@Injectable()
export class TagAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async listarTags(page,limit): Promise<Resposta> {
        let url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/tag';


        if (page) {
            url = url + "?page=" + page
        }

        if (limit) {
            url = url + "&limit=" + limit
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async listarTagById(id: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/tag/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async cadastarTag(dados: CadastrarTagRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/tag';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

    public async editarTag(id: number, dados: EditarTagRequest): Promise<Resposta>{
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/tag/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta;
    }

    public async alterarStatus(id: number, dados: any): Promise<Resposta>{
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/tag/status/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta;
    }
    

}

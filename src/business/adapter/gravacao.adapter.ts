import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { Injectable } from "@nestjs/common";
import { SituacaoAudioEnum } from "src/model/enums/situacao-audio.enum";

@Injectable()
export class GravacaoAdapter {

        constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async retornarDadosGravacoes(pagina: number, tamanho: number, data?: string, uor?: string, situacao?: SituacaoAudioEnum) {
        let url = this.ambienteService.get('WEBSERVICE_GRAVACAO') + `/gravacao/centralizado/dados`;

        const params = new URLSearchParams();
        params.append('pagina', `${pagina}`);
        params.append('tamanho', `${tamanho}`);
        

        if(data){
            params.append('data', `${data}`);
        }

        if(uor){
            params.append('uor', `${uor}`);
        }

        if(situacao){
            params.append('situacao', `${situacao}`);
        }

        url += `?${params.toString()}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {});
        return resposta;
    }

    public async buscarPorArquivoAudio(id: number, pagina: number, tamanho: number) {
        let url = this.ambienteService.get('WEBSERVICE_GRAVACAO') + `/gravacao/centralizado/log/${id}`;

        const params = new URLSearchParams();
        params.append('pagina', `${pagina}`);
        params.append('tamanho', `${tamanho}`);

        url += `?${params.toString()}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {});
        return resposta;
    }
    
}
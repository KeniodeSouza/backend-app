import { Injectable } from "@nestjs/common";
import { GravacaoAdapter } from "./adapter/gravacao.adapter";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { SituacaoAudioEnum } from "src/model/enums/situacao-audio.enum";

@Injectable()
export class GravacaoService {

    constructor(private adapter: GravacaoAdapter, private logService: LogService) { }
    
    public async retornarDadosGravacoes(pagina: number, tamanho: number, data?: string, uor?: string, situacao?: SituacaoAudioEnum) {
        return await this.adapter.retornarDadosGravacoes(pagina, tamanho, data, uor, situacao);
    }

    public async buscarPorArquivoAudio(id: number, pagina: number, tamanho: number) {
        return await this.adapter.buscarPorArquivoAudio(id, pagina, tamanho);
    }

}
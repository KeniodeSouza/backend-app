import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { MensagemVozRequest } from "src/controller/requests/mensagem-voz.request";
import { CadastroRamalAudioBidirecionalRequest } from "src/controller/requests/ramal/cadastro.ramal.audiobidirecional";
import { PesquisaRamalAudioBidirecionalRequest } from "src/controller/requests/ramal/pesquisa.ramal.audiobidirecional.request";
import { AudioBidirecionalAdapter } from "./adapter/telefoniaCentralizada/audioBidirecional.adapter";

@Injectable()
export class AudioBidirecionalService {

    constructor(
                private audioBidirecionalAdapter: AudioBidirecionalAdapter,
                private logService: LogService
    ) { }

    public async dispararMensagemVoz(request: MensagemVozRequest, $token): Promise<any[]> {
        return await this.audioBidirecionalAdapter.dispararMensagemVoz(request, $token);
    }

    public async interromperMensagemVoz(ramal: string, mensagem: string, $token): Promise<any[]> {
        return await this.audioBidirecionalAdapter.interromperMensagemVoz(ramal, mensagem, $token);
    }

    public async cadastroRamal(dto: CadastroRamalAudioBidirecionalRequest): Promise<any[]> {
        return await this.audioBidirecionalAdapter.cadastroRamal(dto);
    }


    public async atualizarRamal(id: string, dto: CadastroRamalAudioBidirecionalRequest): Promise<any[]> {
        return await this.audioBidirecionalAdapter.atualizarRamal(id, dto);
    }

    public async listarRamais(pagina: number, tamanho: number): Promise<any[]> {
        const [lista, paginacao] = await this.audioBidirecionalAdapter.listarRamais(pagina, tamanho);

        lista.map((ramal) => {
            ramal.password = null;
        })

        return [lista, paginacao];
    }

    public async buscarPorUuid(uuid: string): Promise<any[]> {
        return await this.audioBidirecionalAdapter.buscarPorUuid(uuid);
    }

    public async excluirPorUuid(uuid: string): Promise<any[]> {
        return await this.audioBidirecionalAdapter.excluirPorUuid(uuid);
    }

    public async buscarPorFiltro(pesquisa: PesquisaRamalAudioBidirecionalRequest): Promise<any[]> {

        for (let key in pesquisa) {
            if (pesquisa[key] === 'null') delete pesquisa[key];
        }

        const [lista, paginacao] = await this.audioBidirecionalAdapter.buscarPorFiltro(pesquisa);

        return [lista, paginacao];
    }

}
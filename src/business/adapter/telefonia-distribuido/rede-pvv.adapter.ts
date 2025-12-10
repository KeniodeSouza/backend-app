import { AmbienteService, ConexaoAdapter, Resposta } from "@bbts/teya-webservice-node-lib";
import { Injectable } from "@nestjs/common";
import { CentralDTO, RedeDTO } from "src/controller/requests/telefonia-distribuido/rede-pvv.dto";

@Injectable()
export class RedePvvAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter){ }

    public async retornarCentralPorUor(uor: number): Promise<any[]> {
        const url = `${this.ambienteService.get('WEBSERVICE_TELEFONIA_DISTRIBUIDO')}/cadastro/central/uor/${uor}`

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {})

        return resposta.lista;
    }

    public async salvarCentral(dto: CentralDTO, uor: number){
        const url = `${this.ambienteService.get('WEBSERVICE_TELEFONIA_DISTRIBUIDO')}/cadastro/central/uor/${uor}`

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dto);
        return resposta.lista;
    }

    public async retornarRedesPorUor(uor: number, pagina = 1, tamanho = 10): Promise<Resposta> {
        const url = `${this.ambienteService.get('WEBSERVICE_TELEFONIA_DISTRIBUIDO')}/cadastro/rede/uor/${uor}?pagina=${pagina}&tamanho=${tamanho}`

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {})

        return resposta;
    }

    public async cadastrarRede(dto: RedeDTO){
        const url = `${this.ambienteService.get('WEBSERVICE_TELEFONIA_DISTRIBUIDO')}/cadastro/rede`

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dto);

        return resposta.lista;
    }

    public async editarRede(id: number, dto: RedeDTO){
        const url = `${this.ambienteService.get('WEBSERVICE_TELEFONIA_DISTRIBUIDO')}/cadastro/rede/${id}`

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dto);

        return resposta.lista;
    }
    
}
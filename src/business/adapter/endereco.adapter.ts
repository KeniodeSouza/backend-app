import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class EnderecoAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

    public async retornaTodasUf(uf?: string): Promise<any[]> {

        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/endereco/uf';

        if (uf) {
            url += '?uf=' + uf
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta?.lista?.length > 1 ? resposta?.lista : [resposta?.lista];
    }

    public async retornaTodasUfBr(uf?: string): Promise<any> {

        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/endereco/br/uf';

        if (uf) {
            url += '?uf=' + uf
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async retornaUfPorDdr(ddr: number): Promise<any> {

        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/endereco/uf/por-ddr/' + ddr;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

}
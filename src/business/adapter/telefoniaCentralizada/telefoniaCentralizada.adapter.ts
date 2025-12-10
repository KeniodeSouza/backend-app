import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class TelefoniaCentralizadoAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

    public async retornaDominios(): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + '/telefonia/dominios';

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async retornarNumeroImpessoalUsuarios(page: number = 1, limit: number = 10): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/numero-impessoal/usuarios?page=${page}&limit=${limit}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return [resposta.lista, resposta.paginacao];
    }

    public async rettornarNumeroImpessoalUsuarioPorDominio(dominio: String, matriculaApelido: string, page: number = 1, limit: number = 10): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/numero-impessoal/usuario/filtro-dominio/paginado?page=${page}&limit=${limit}`;
        if (dominio) url += `&dominio=${dominio}`;
        if (matriculaApelido) url += `&matriculaApelido=${matriculaApelido}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return [resposta.lista, resposta.paginacao];
    }

    public async desvincularNumeroImpessoal(body): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + '/telefonia/numero-impessoal/desvincular';

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, body);
        return resposta.lista;
    }

    public async vincularNumeroImpessoal(body): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + '/telefonia/numero-impessoal/vincular';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, body);
        return resposta.lista;
    }

    public async retornarTroncoPorUf(uf: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/tronco/${uf}/consultar`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async retornarTodosNumerosTronco(): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/numerotronco`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async retornarTodosNumerosPorDdr(id, ddr: string, numerotronco: number, ambiente: string, page: number = 1, limit: number = 10, envfilter: boolean): Promise<any> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/numerotronco/ddr`;
        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, { id: id, ddr: ddr, numerotronco: numerotronco, ambiente: ambiente, page: page, limit: limit, envfilter: envfilter });
        return [resposta.lista, resposta.paginacao];
    }

    public async adicionarNumeroTronco(ddr: string, numerotronco: string, ambiente: string, uf: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + '/numerotronco/';
        const dados: any = { ddr, numerotronco, ambiente, uf }
        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }

    public async atualizarNumeroTronco(id: number, ddr: number, numerotronco: number, ambiente: string, uf: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/numerotronco/${id}`;

        const dados: any = { ddr, numerotronco, ambiente, uf }
        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta.lista;
    }

    public async deletarNumeroTronco(id): Promise<any> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/numerotronco/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url, '', {}, {});
    }

    public async cadastroNumeroImpessoal(body): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/numero-impessoal/cadastro`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, body);
        return resposta.lista;
    }

}
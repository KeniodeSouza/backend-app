import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class DependenciaAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

    public async retornaTodasDependencia(page: number = 1, limit: number = 10): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + `/dependencia?page=${page}&limit=${limit}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async retornaTodasDependenciaFiltrada(page: number = 1, limit: number = 10, uor?: string, uf?: string, nome?: string, prefixo?: string, sb?: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + `/dependencia/filtrar?page=${page}&limit=${limit}`;

        if (uor) {
            url += `&uor=${uor}`;
        }

        if (nome) {
            url += `&nome=${nome}`;
        }

        if (uf) {
            url += `&uf=${uf}`;
        }

        if (prefixo) {
            url += `&prefixo=${prefixo}`;
        }

        if (sb) {
            url += `&sb=${sb}`;
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async retornarDependenciasPorUor(uor: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/dependencia/uor/' + uor;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async retornarDependenciasPorNome(dependencia: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/dependencia/' + dependencia;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async atualizaDependenciaPorMatricula(dependencia: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + dependencia
        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }

    public async atualizarDependenciaPorUor(emailResponsavel: string, uor: string, descricao: string, sb: string, prefixo: string, responsavel: string) {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/dependencia'

        const dados: any = { emailResponsavel, uor, descricao, sb, prefixo, responsavel }

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return await resposta.lista;
    }

    public async criarDependenciaPorUor(emailResponsavel: string, uor: string, descricao: string, sb: string, prefixo: string, responsavel: string) {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/dependencia'

        const dados: any = { emailResponsavel, uor, descricao, sb, prefixo, responsavel }
        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return await resposta;
    }

    public async retornarDependenciasPorId(id: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_DEPENDENCIA') + '/dependencia/id/' + id;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return await resposta.lista;
    }
}
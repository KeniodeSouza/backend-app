import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from '@bbts/teya-webservice-node-lib';

@Injectable()
export class ClientesApiAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async retornarSistemas(): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/sistema';
        
        const resposta: Resposta = await this.conexaoAdapter.sendGetCliente(url);
        return resposta.lista;
    }

    public async retornarClientes(): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente';

        const resposta: Resposta = await this.conexaoAdapter.sendGetCliente(url);
        return resposta.lista;
    }

    public async retornarServicosDashboard(): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/servico/dashboard';

        const resposta: Resposta = await this.conexaoAdapter.sendGetCliente(url);
        return resposta.lista;
    }

    public async retornaDominiosAmbientes(): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/ambiente/dominio';

        const resposta: Resposta = await this.conexaoAdapter.sendGetCliente(url);
        return resposta.lista;
    }

    public async dashboard(ambiente: string, sistema: string, servico: string, cliente: number): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/ambiente/dashboard?ambiente=' + ambiente + '&sistema=' + sistema + '&servico=' + servico + '&cliente=' + cliente;
        const resposta: Resposta = await this.conexaoAdapter.sendGetCliente(url);
        return resposta.lista;
    }

    public async buscarTodosClientes(page?: number, limit?: number, uuid?: string, ambiente?: string, servicos?: string, sistema?: string, cliente?: string, urlCampo?: string) {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/buscarClientes?page=' + page + '&limit=' + limit;

        if (uuid) {
            url = url + "&uuid=" + uuid
        }

        if (ambiente) {
            url = url + "&ambiente=" + ambiente
        }

        if (servicos) {
            url = url + "&servicos=" + servicos
        }

        if (sistema) {
            url = url + "&sistema=" + sistema
        }

        if (cliente) {
            url = url + "&cliente=" + cliente
        }

        if (urlCampo) {
            url = url + "&url=" + urlCampo
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async criarVariaveis(dados: any) {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/criarVariaveis'

        await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return []
    }


    public async deletarVariaveis(id: number) {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/deletarVariaveis'

        if (id) {
            url = url + "?id=" + id
        }

        await this.conexaoAdapter.sendDelete(url);
        return []
    }

    public async deletarDominios(id: string) {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/deletarDominios'

        if (id) {
            url = url + "?id=" + id
        }

        await this.conexaoAdapter.sendDelete(url);
        return []
    }

    public async atualizarTodosCampos(dados: any) {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/atualizarTodosCampos';
        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta.lista;
    }

    public async atualizarVars(dados: any) {
        const url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/cliente/atualizarVars';
        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta.lista;
    }

    public async parametrosLimiteLicenca(dados: any) {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/parametros/webphone'

        const resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return [resposta]
    }

    public async retornarParametrosLimiteLicenca() {
        let url = this.ambienteService.get('WEBSERVICE_CLIENTE') + '/parametros/webphone/limite-licenca?coluna=LIMITE_LICENCA'

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }
}
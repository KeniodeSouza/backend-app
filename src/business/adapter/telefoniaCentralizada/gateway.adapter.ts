import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class GatewayAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

    public async retornarGateway(pagina: number = 1, tamanho: number = 10, tronco?: string, id?: string, gateway_uuid?: string, register?: boolean, enabled?: boolean): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx?pagina=${pagina}&tamanho=${tamanho}`;


        if (tronco) {
            url += "&tronco=" + tronco
        }

        if (id) {
            url += "&id=" + id
        }

        if (gateway_uuid) {
            url += "&gateway_uuid=" + gateway_uuid
        }

        if (register != null) {
            url += "&register=" + register
        }

        if (enabled != null) {
            url += "&enabled=" + enabled
        }

        console.log(url)

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '');
        return [resposta.lista, resposta.paginacao];
    }


    public async retornarGatewayProxy(pagina: number = 1, tamanho: number = 10, tronco?: string, id?: string, gateway_uuid?: string, register?: boolean, enabled?: boolean): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/proxy?pagina=${pagina}&tamanho=${tamanho}`;


        if (tronco) {
            url += "&tronco=" + tronco
        }

        if (id) {
            url += "&id=" + id
        }

        if (gateway_uuid) {
            url += "&gateway_uuid=" + gateway_uuid
        }

        if (register) {
            url += "&register=" + register
        }

        if (enabled) {
            url += "&enabled=" + enabled
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '');
        return [resposta.lista, resposta.paginacao];
    }

    public async ativarGatewayTronco(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/${id}/ativar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '');
        return resposta.lista;
    }

    public async desativarGatewayTronco(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/${id}/desativar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '');
        return resposta.lista;
    }

    public async iniciarGatewayTronco(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/${id}/iniciar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '');
        return resposta.lista;
    }

    public async pararGatewayTronco(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/${id}/parar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '');
        return resposta.lista;
    }

    public async copiarGatewayTronco(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/${id}/copiar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '');
        return resposta.lista;
    }

    public async removerGatewayPabx(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/${id}/remover`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url);
        return resposta.lista;
    }

    public async removerGatewayProxy(id): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/proxy/${id}/remover`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url);
        return resposta.lista;
    }

    public async cadastrarGatewayPabx(gatewayRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/cadastrar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, gatewayRequest);
        return resposta.lista;
    }

    public async cadastrarGatewayProxy(gatewayRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/proxy/cadastrar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, gatewayRequest);
        return resposta.lista;
    }

    public async atualizarGatewayPabx(id, gatewayRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/pabx/${id}/atualizar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, gatewayRequest);
        return resposta.lista;
    }

    public async atualizarGatewayProxy(id, gatewayRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/gateway/proxy/${id}/atualizar`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, gatewayRequest);
        return resposta.lista;
    }

    public async listarSipProfiles(): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/sip`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '');
        return resposta.lista;
    }
}
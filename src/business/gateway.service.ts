import { Injectable } from '@nestjs/common';
import { LogService } from '@bbts/teya-webservice-node-lib';
import { GatewayAdapter } from './adapter/telefoniaCentralizada/gateway.adapter';

@Injectable()
export class GatewayService {

    constructor(private gatewayAdapter: GatewayAdapter, private logService: LogService) { }

    public async retornarGateway(pagina, tamanho, tronco, id, gateway_uuid, register, enabled): Promise<any[]> {
        return this.gatewayAdapter.retornarGateway(pagina, tamanho, tronco, id, gateway_uuid, register, enabled);
    }

    public async retornarGatewayProxy(pagina, tamanho, tronco, id, gateway_uuid, register, enabled): Promise<any[]> {
        return this.gatewayAdapter.retornarGatewayProxy(pagina, tamanho, tronco, id, gateway_uuid, register, enabled);
    }

    public async retornarGatewayTronco(tronco): Promise<any[]> {
        return this.gatewayAdapter.retornarGateway(1, 10, tronco);
    }

    public async ativarGatewayTronco(id): Promise<any[]> {
        return this.gatewayAdapter.ativarGatewayTronco(id);
    }

    public async desativarGatewayTronco(id): Promise<any[]> {
        return this.gatewayAdapter.desativarGatewayTronco(id);
    }

    public async cadastrarGatewayPabx(gatewayRequest): Promise<any[]> {
        return this.gatewayAdapter.cadastrarGatewayPabx(gatewayRequest);
    }

    public async cadastrarGatewayProxy(gatewayRequest): Promise<any[]> {
        return this.gatewayAdapter.cadastrarGatewayProxy(gatewayRequest);
    }

    public async atualizarGatewayPabx(id, gatewayRequest): Promise<any[]> {
        return this.gatewayAdapter.atualizarGatewayPabx(id, gatewayRequest);
    }

    public async atualizarGatewayProxy(id, gatewayRequest): Promise<any[]> {
        return this.gatewayAdapter.atualizarGatewayProxy(id, gatewayRequest);
    }

    public async consultarGatewayPabx(id): Promise<any[]> {
        return this.gatewayAdapter.retornarGateway(0, 10, "", "", id);
    }

    public async consultarGatewayProxy(id): Promise<any[]> {
        return this.gatewayAdapter.retornarGatewayProxy(0, 10, "", "", id);
    }

    public async listarSipProfiles(): Promise<any[]> {
        return this.gatewayAdapter.listarSipProfiles();
    }

    public async pararGatewayTronco(id): Promise<any[]> {
        return this.gatewayAdapter.pararGatewayTronco(id);
    }

    public async iniciarGatewayTronco(id): Promise<any[]> {
        return this.gatewayAdapter.iniciarGatewayTronco(id);
    }

    public async removerGatewayPabx(id): Promise<any[]> {
        return this.gatewayAdapter.removerGatewayPabx(id);
    }

    public async removerGatewayProxy(id): Promise<any[]> {
        return this.gatewayAdapter.removerGatewayProxy(id);
    }
}
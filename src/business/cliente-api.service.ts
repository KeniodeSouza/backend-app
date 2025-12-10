import { Injectable } from "@nestjs/common";
import { ParametroWebphoneLimiteLicencaRequest } from "src/controller/requests/parametro.webphone.limite.licenca";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { ClientesApiAdapter } from "./adapter/clientes-api.adapter";
require('dotenv').config();

@Injectable()
export class ClienteApiService {

    constructor(private clientesApiAdapter: ClientesApiAdapter, private logService: LogService) { }

    public async retornarSistemas(): Promise<any[]> {
        return await this.clientesApiAdapter.retornarSistemas();
    }

    public async retornarClientes(): Promise<any[]> {
        return await this.clientesApiAdapter.retornarClientes();
    }

    public async retornarServicos(): Promise<any[]> {
        return await this.clientesApiAdapter.retornarServicosDashboard();
    }

    public async dashboard(ambiente: string, sistema: string, servico: string, cliente: number): Promise<any[]> {
        return await this.clientesApiAdapter.dashboard(ambiente, sistema, servico, cliente);
    }

    public async buscarTodosClientes(page?: number, limit?: number, uuid?: string, ambiente?: string, servicos?: string, sistema?: string, cliente?: string, url?: string) {
        return await this.clientesApiAdapter.buscarTodosClientes(page, limit, uuid, ambiente, servicos, sistema, cliente, url)
    }

    public async deletarVariaveis( id?: number) {
        return await this.clientesApiAdapter.deletarVariaveis(id)
    }

    public async deletarDominios(id: string) {
        return await this.clientesApiAdapter.deletarDominios(id)
    }

    public async atualizarTodosCampos(dados: any) { 
        return await this.clientesApiAdapter.atualizarTodosCampos(dados)
    }

    public async atualizarVars(dados: any) { 
        return await this.clientesApiAdapter.atualizarVars(dados)
    }

    public async criarVariaveis(dados: any) {
        return await this.clientesApiAdapter.criarVariaveis(dados)
    }

    public async parametroWebphoneLimiteLicenca(body: ParametroWebphoneLimiteLicencaRequest): Promise<any[]> {
        const dados = {
            coluna: 'LIMITE_LICENCA',
            valor: body.limiteLicenca
        };

        return this.clientesApiAdapter.parametrosLimiteLicenca(dados);
    }

    public async retornarParametroWebphoneLimiteLicenca(): Promise<any[]> {
        return  this.clientesApiAdapter.retornarParametrosLimiteLicenca();
    }

}
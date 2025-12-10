import { Injectable } from "@nestjs/common";
import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { LogConexaoUsuarioAdapter } from "./adapter/webphone/log-conexao-usuario.adapter";

@Injectable()
export class DashboardWebphoneService {

    constructor(private logConexaoUsuarioAdapter: LogConexaoUsuarioAdapter, private logService: LogService) { }

    public async agruparGraficos(dataInicial: string, dataFinal: string): Promise<any[]> {
        return await this.logConexaoUsuarioAdapter.agruparDados(dataInicial, dataFinal);
    }
    
}

import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class LogConexaoUsuarioAdapter {

  constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) { }

  public async agruparDados(dataInicial: string, dataFinal: string): Promise<any[]> {
    const url = this.ambienteService.get('WEBSERVICE_LOG_AUDITORIA') + `/log/conexao/dashboard?data-inicial=${dataInicial}&data-final=${dataFinal}`;

    const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
    return resposta.lista;
  }

}

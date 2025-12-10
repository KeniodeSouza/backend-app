import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class TelefoniaApiAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async gerarToken(usuario: string, senha: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_API') + '/solicitar-token';

        const dados = {
            login: usuario,
            senha: senha
        };

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }


    public async login(usuario: string, pin: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_API') + '/login-pvv';

        const dados = {
            matricula: usuario,
            ramal: usuario,
            pin: pin
        };

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }
    
    public async logout(usuario: string) {
        const url = this.ambienteService.get('WEBSERVICE_TELEFONIA_API') + '/logoff-pvv';
        
        const dados = {
            matricula: usuario,
            ramal: usuario
        };
        
        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }
    
    public async chamadaClickToCall(usuario: string, numeroDestino: string) {
        const url = this.ambienteService.get('WEBSERVICE_TELEFONIA_API')+'/click-to-call-pvv';

        const dados = {
            matricula: usuario,
            ramal: usuario,
            numero_destino: numeroDestino
        };

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta.lista;
    }
    
    public async presence(usuario: string) {
        const url = this.ambienteService.get('WEBSERVICE_TELEFONIA_API')+'/presence-pvv';

        const dados = {
            matricula: usuario,
            ramal: usuario
        };

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, dados);
        return resposta.lista;
    }

}
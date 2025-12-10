import { Injectable } from "@nestjs/common";
import { AmbienteService, AutenticadorTokenAdapter, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class AutenticadorAdapter extends AutenticadorTokenAdapter {

    constructor(protected ambienteService: AmbienteService, protected conexaoAdapter: ConexaoAdapter, protected logService: LogService) {
        super(ambienteService, conexaoAdapter, logService);
    }

    public async login(usuario: string, senha: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_AUTENTICADOR') + '/logar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, { usuario: usuario, senha: senha });
        return resposta.lista;
    }
    
    public async usuarioTokenSSO(code: string) {
        const url = this.ambienteService.get('WEBSERVICE_AUTENTICADOR')+'/sso/usuario';
        let dados = [{'code': code}];
        
        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, dados);
        return resposta.lista;
    }
    
    public async usuarioTokenJwt(token: string) {
        const url = this.ambienteService.get('WEBSERVICE_AUTENTICADOR')+'/token/usuario';
        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, token);
        return resposta.lista;
    }

}
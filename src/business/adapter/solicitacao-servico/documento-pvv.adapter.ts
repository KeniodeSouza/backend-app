import { AmbienteService, ConexaoAdapter } from "@bbts/teya-webservice-node-lib";
import { Injectable } from "@nestjs/common";
import { TipoDocumentoEnum } from "src/model/enums/tipo-documento.enum";

@Injectable()
export class DocumentoPvvAdapter {
    
    constructor(
        private conexaoAdapter: ConexaoAdapter,
        private ambienteService: AmbienteService
    ) {}

    public async uploadDocumento(idSolicitacao: number, mimeType: string, arquivoNome: string, tipoDocumento: TipoDocumentoEnum, arquivoBase64: string, matricula: string){
        const url = `${this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO')}/documento-pvv`
        
        const dados = {
            id_solicitacao: idSolicitacao,
            matricula_usuario: matricula,
            mime_type: mimeType,
            arquivo_nome: arquivoNome,
            tipo_nome: tipoDocumento,
            arquivo: arquivoBase64
        }

        return await this.conexaoAdapter.sendPost(url, '', {}, dados);
    }

    public async buscarDocumentosEnviados(idSolicitacao: number){
        const url = `${this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO')}/documento-pvv/enviados/${idSolicitacao}`
        
        const resposta = await this.conexaoAdapter.sendGet(url);

        return resposta.lista;
    }

    public async excluirDocumentoEnviado(idDocumento: number){
        const url = `${this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO')}/documento-pvv/${idDocumento}`
        
        return await this.conexaoAdapter.sendDelete(url);
    }

    public async downloadDocumento(nomeDocumento: string){
        const url = `${this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO')}/documento-pvv/download/${nomeDocumento}`
        
        return await this.conexaoAdapter.sendGet(url);
    }
}
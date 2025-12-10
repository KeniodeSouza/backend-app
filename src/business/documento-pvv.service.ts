import { ArquivoRequest } from 'src/controller/requests/arquivo.request';
import { DocumentoPvvAdapter } from './adapter/solicitacao-servico/documento-pvv.adapter';
import { Injectable } from "@nestjs/common";
import { TipoDocumentoEnum } from 'src/model/enums/tipo-documento.enum';

@Injectable()
export class DocumentoPvvService {
    
    constructor(
        private documentoPvvAdapter: DocumentoPvvAdapter
    ) {}

    public async uploadDocumento(idSolicitacao: number, arquivo: ArquivoRequest, tipoDocumento: TipoDocumentoEnum, matricula: string){
        const arquivoBase64 = arquivo.bytes.toString('base64');
        return await this.documentoPvvAdapter.uploadDocumento(idSolicitacao, arquivo.mimetype, arquivo.filename, tipoDocumento, arquivoBase64, matricula);
    }

    public async buscarDocumentosEnviados(idSolicitacao: number){
        return await this.documentoPvvAdapter.buscarDocumentosEnviados(idSolicitacao);
    }

    public async downloadDocumento(nomeDocumento: string){
        const resposta = await this.documentoPvvAdapter.downloadDocumento(nomeDocumento);
        const buffer = Buffer.from(resposta.lista[0].arquivo, 'base64');
        
        return buffer;
    }

    public async excluirDocumentoEnviado(idDocumento: number){
        return await this.documentoPvvAdapter.excluirDocumentoEnviado(idDocumento);
    }

}
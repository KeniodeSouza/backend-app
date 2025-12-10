import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerUtil, Resposta, ValidacaoException } from "@bbts/teya-webservice-node-lib";
import { Controller, Delete, Get, Param, Post, Req, Res } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiHeader } from "@nestjs/swagger";
import { DocumentoPvvService } from "src/business/documento-pvv.service";
import { TipoDocumentoEnum } from 'src/model/enums/tipo-documento.enum';
import { ArquivoRequest } from './requests/arquivo.request';
import { extname } from 'path';

@Controller('documento-pvv')
export class DocumentoPvvController {

    constructor(
        private documentoPvvService: DocumentoPvvService,
        private controllerUtil: ControllerUtil
    ) {}

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/:id')
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        description: 'Arquivo de áudio',
        type: 'multipart/form-data',
        schema: {
            type: 'object',
            properties: {
                arquivo: {
                    type: 'string',
                    format: 'binary',
                    description: 'Documento para upload ao storage',
                },
                tipo_arquivo: {
                    type: 'string',
                    enum: Object.values(TipoDocumentoEnum),
                    description: 'Tipo do arquivo',
                    example: TipoDocumentoEnum.RAT_ATIVACAO
                }
            },
            required: ['arquivo', 'tipo_arquivo'],
        },
    })
    public async uploadDocumento(
        @Param('id') id: number,
        @Req() request: FastifyRequest
    ){
        const usuarioLogado = await this.controllerUtil.getUsuarioLogado(request);  
        const parts = request.parts();
        let tipoArquivo: TipoDocumentoEnum = null;
        let arquivo: ArquivoRequest = null;

        for await (const part of parts){
            if(part.type === 'file' && part.fieldname === 'arquivo'){
                const arrayBuffer = await part.file.toArray();
                const filename = part.filename.trim().toLowerCase();
                const ext = extname(filename).trim().toLowerCase();

                const extensoesValidas = ['.pdf', '.doc', '.docx', '.txt'];
                const mimeTypesValidos = [
                    'application/pdf',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    'text/plain'
                ];

                if (!extensoesValidas.includes(ext) || !mimeTypesValidos.includes(part.mimetype)) {
                    throw new ValidacaoException('Apenas arquivos PDF, DOC, DOCX ou TXT são permitidos.');
                }

                arquivo = {
                    filename,
                    mimetype: part.mimetype,
                    size: part.file.bytesRead,
                    extension: ext,
                    bytes: Buffer.concat(arrayBuffer)
                };        
            } 
            
            if (part.type === 'field' && part.fieldname === 'tipo_arquivo') {
                tipoArquivo = TipoDocumentoEnum[part.value as string];
            }
        }

        if(!arquivo || !tipoArquivo){
            throw new ValidacaoException('Campo documento e seu tipo são obrigatórios');
        }

        await this.documentoPvvService.uploadDocumento(id, arquivo, tipoArquivo, usuarioLogado.matricula);

        return new Resposta('Documento enviado ao storage com sucesso!');
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/enviados/:id')
    public async buscarDocumentosEnviados(@Param('id') idSolicitacao: number){
        const dados = await this.documentoPvvService.buscarDocumentosEnviados(idSolicitacao);

        return new Resposta('Retorno de dados de documentos', dados);
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/:id')
    public async excluirDocumentoEnviados(
        @Param('id') idDocumento: number
    ){
        await this.documentoPvvService.excluirDocumentoEnviado(idDocumento);
        
        return new Resposta('Retorno de dados de documentos', []);
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/download/:nomeArquivo')
    public async baixarDocumento(
        @Param('nomeArquivo') nomeArquivo: string,
        @Res() reply: FastifyReply
    ){
        const buffer = await this.documentoPvvService.downloadDocumento(nomeArquivo);
        
        return reply
            .header('Content-Disposition', `attachment; filename="${nomeArquivo}"`)
            .header('Content-Type', 'application/octet-stream')
            .send(buffer);
    }

}
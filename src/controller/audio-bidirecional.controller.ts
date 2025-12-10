import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiParam, ApiQuery } from '@nestjs/swagger';
import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerUtil, LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { AudioBidirecionalService } from 'src/business/audio-bidirecional.service';
import { MensagemVozRequest } from './requests/mensagem-voz.request';
import { CadastroRamalAudioBidirecionalRequest } from './requests/ramal/cadastro.ramal.audiobidirecional';
import { PesquisaRamalAudioBidirecionalRequest } from './requests/ramal/pesquisa.ramal.audiobidirecional.request';

@Controller('audio-bidirecional')
export class AudioBidirecionalController {

    constructor(private audioBidirecionalService: AudioBidirecionalService, private controllerUtil: ControllerUtil, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/mensagem-voz')
    public async dispararMensagemVoz(@Body() mensagemVozRequest: MensagemVozRequest, @Req() request: FastifyRequest): Promise<Resposta> {
        await this.audioBidirecionalService.dispararMensagemVoz(mensagemVozRequest, this.controllerUtil.getHeaderToken(request));

        const resposta: Resposta = new Resposta('Mensagem de voz disparada com sucesso!');
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/mensagem-voz/:ramal/:mensagem')
    public async interromperMensagemVoz(@Param('ramal') ramal: string, @Param('mensagem') mensagem: string, @Req() request: FastifyRequest): Promise<Resposta> {
        const dados: any[] = await this.audioBidirecionalService.interromperMensagemVoz(ramal, mensagem, this.controllerUtil.getHeaderToken(request));

        const resposta: Resposta = new Resposta('Mensagem de voz interrompida com sucesso!', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/ramal')
    public async cadastroRamal(
        @Body() cadastroRamalRequest: CadastroRamalAudioBidirecionalRequest
    ): Promise<Resposta> {

        const dados: any[] = await this.audioBidirecionalService.cadastroRamal(cadastroRamalRequest);

        const resposta: Resposta = new Resposta('Ramal cadastrado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/ramal/:uuid')
    public async atualizarRamal(
        @Body() atualizarRamalRequest: CadastroRamalAudioBidirecionalRequest,
        @Param('uuid') id: string
    ): Promise<Resposta> {

        const dados: any[] = await this.audioBidirecionalService.atualizarRamal(id, atualizarRamalRequest);

        const resposta: Resposta = new Resposta('Ramal editado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal')
    public async listarRamais(
        @Query('pagina') pagina: number,
        @Query('tamanho') tamanho: number
    ): Promise<Resposta> {

        const dados: any[] = await this.audioBidirecionalService.listarRamais(pagina, tamanho);

        const resposta: Resposta = new Resposta('Ramais retornados com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal/:uuid')
    public async buscarPorUuid(
        @Param('uuid') uuid: string
    ): Promise<Resposta> {

        const dados: any[] = await this.audioBidirecionalService.buscarPorUuid(uuid);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/ramal/:uuid')
    public async excluirPorUuid(
        @Param('uuid') uuid: string
    ): Promise<Resposta> {

        const dados: any[] = await this.audioBidirecionalService.excluirPorUuid(uuid);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal/pesquisar')
    public async buscarPorFiltro(
        @Query() pesquisa: PesquisaRamalAudioBidirecionalRequest
    ): Promise<Resposta> {
        const dados: any[] = await this.audioBidirecionalService.buscarPorFiltro(pesquisa);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }
    
}


import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { Controller, Get, Patch, Injectable, Post, Query, Param, Req, Body, HttpException, HttpStatus, Put } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader } from "@nestjs/swagger";
import { SolicitacaoTagService } from "src/business/solicitacao-tag.service";
import { CadastrarTagRequest, EditarTagRequest, StatusTagRequest } from "./requests/gestao.tag.request";

@Controller('tag')
export class SolicitacaoTagController {

    constructor(private solicitacaoTagService: SolicitacaoTagService, private logService: LogService) { }

    @ApiBearerAuth()  
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/')
    public async listarTags(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10
    ): Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoTagService.listarTags(page,limit);
            return resposta;
    }

    @ApiBearerAuth()  
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/:id')
    public async listarTagByI(@Param('id') id: number) : Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoTagService.listarTagById(id);
            return resposta;
    }
    
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/')
    public async cadastrarTag(@Body() dados: CadastrarTagRequest): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoTagService.cadastrarTag(dados);
        return resposta;
    }
    
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/:id')
    public async editarTag(@Param('id') id: number, @Body() dados: EditarTagRequest): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoTagService.editarTag(id, dados)
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/status/:id')
    public async alterarStatus(@Param('id') id: number, @Body() dados: StatusTagRequest): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoTagService.alterarStatus(id, dados)
        return resposta;
    }


}

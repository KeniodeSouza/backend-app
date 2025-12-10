
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, ValidationPipe } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiHeader } from "@nestjs/swagger";
import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { PesquisaSatisfacaoService } from "src/business/pesquisa-satisfacao.service";
import { AvaliacaoPesquisaRequest } from "./requests/avaliacao-pesquisa.request";
import { AvaliacaoRespostaRequest } from "./requests/avaliacao-resposta.request";
import { PerguntaRequest } from "./requests/pergunta.request";
import { RegistraUsuarioPesquisaRequest } from "./requests/registra-usuario-pesquisa.request";

@Controller('pesquisa-satisfacao')
export class PesquisaSatisfacaoController {

  constructor(private gestaoPesquisa: PesquisaSatisfacaoService, private logService: LogService) { }

  @ApiBearerAuth()
  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Get('/avaliacao')
  async listarServicos(): Promise<Resposta> {
    const resposta: Resposta = await this.gestaoPesquisa.listarServicos()
    return resposta;
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Get('find/:id')
  async retornarPesquisaAvaliacaoPorId(@Param('id') id: number): Promise<Resposta> {
    return await this.gestaoPesquisa.retornarPesquisaAvaliacaoPorId(id);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Delete('/:id')
  async deletarPesquisaAvaliacao(@Param('id') id: number): Promise<Resposta> {
    return await this.gestaoPesquisa.deletarPesquisa(id);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Delete('pergunta/:id')
  async deletarPergunta(@Param('id') id: number): Promise<Resposta> {
    return await this.gestaoPesquisa.deletarPergunta(id);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Put(':id')
  async editarPesquisa(@Param('id') id: number, @Body(ValidationPipe) avaliacaoPesquisa: AvaliacaoPesquisaRequest): Promise<Resposta> {
    return await this.gestaoPesquisa.editarPesquisa(id, avaliacaoPesquisa);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Put('/pergunta/:id')
  async editarPergunta(@Param('id') id: number, @Body(ValidationPipe) pergunta: PerguntaRequest): Promise<Resposta> {
    return await this.gestaoPesquisa.editarPergunta(id, pergunta);
  }


  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Get('/pergunta')
  async retornarPerguntas(): Promise<Resposta> {
    return await this.gestaoPesquisa.listarPerguntas();
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Get('/pergunta/:id_pesquisa')
  async retornarPerguntasPorPesquisa(@Param('id_pesquisa', ParseIntPipe) idPesquisa: number): Promise<Resposta> {
    return await this.gestaoPesquisa.listarPerguntasPorIdPesquisa(idPesquisa);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Get('/resposta/:id_pergunta')
  async retornarRespostas(@Param('id_pergunta', ParseIntPipe) id: number): Promise<Resposta> {
    return await this.gestaoPesquisa.listarResposta(id);
  }

  // registrar o usuario da pesquisa na tabela de registros
  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Post('/resposta')
  async gravarResposta(@Body(ValidationPipe) avaliacaoResposta: AvaliacaoRespostaRequest[]) {
    return await this.gestaoPesquisa.gravarResposta(avaliacaoResposta);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Post()
  async gravarPesquisa(@Body(ValidationPipe) avaliacaoPesquisa: AvaliacaoPesquisaRequest): Promise<Resposta> {
    return await this.gestaoPesquisa.gravarAvaliacaoPesquisa(avaliacaoPesquisa);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @ApiBody({ type: [PerguntaRequest] })
  @Post('/pergunta')
  async gravarPergunta(@Body(ValidationPipe) pergunta: PerguntaRequest[]) {
    return await this.gestaoPesquisa.gravarPergunta(pergunta);
  }

  @ApiHeader({ name: 'x-cliente-uuid', required: true })
  @Post('/registraPesquisa')
  async registrarUsuarioPesquisa(@Body(ValidationPipe) registra: RegistraUsuarioPesquisaRequest, @Param('id_pesquisa', ParseIntPipe) idPesquisa: number): Promise<Resposta> {
    return await this.gestaoPesquisa.registrarUsuarioPesquisa(registra);
  }
}

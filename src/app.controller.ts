import { Body, Controller, Get, Param, Post, Query, Render, Res, StreamableFile } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeEndpoint, ApiQuery } from '@nestjs/swagger';
import { AmbienteService, LogService, Resposta } from '@bbts/teya-webservice-node-lib';

@Controller()
export class AppController {

  constructor(private appService: AppService, 
              private ambienteService: AmbienteService, private logService: LogService) {}
            
  @ApiExcludeEndpoint()
  @Get()
  index(): string {
    return 'API SGT Backend no ar!';
  }

  @ApiExcludeEndpoint()
  @Get('/ambientes')
  public async retornarAmbientes(): Promise<Resposta> {
      const dados = {}
      dados['HASH'] = this.ambienteService.get('HASH');
      dados['OAUTH_SSO_URL'] = this.ambienteService.get('OAUTH_SSO_URL');
      dados['OAUTH_SSO_URL_CADASTRO'] = this.ambienteService.get('OAUTH_SSO_URL_CADASTRO');
      dados['OAUTH_SSO_CLIENT'] = this.ambienteService.get('OAUTH_SSO_CLIENT');
      dados['OAUTH_SSO_PASS'] = this.ambienteService.get('OAUTH_SSO_PASS');
      dados['OAUTH_SSO_REDIRECT'] = this.ambienteService.get('OAUTH_SSO_REDIRECT');
      dados['OAUTH_SSO_URL_FORM_LOGIN'] = this.ambienteService.get('OAUTH_SSO_URL_FORM_LOGIN');
      dados['AMBIENTE'] = this.ambienteService.get('AMBIENTE');
      dados['CLIENTE_SIGLA'] = this.ambienteService.clienteSigla();
      dados['CLIENTE_ID'] = this.ambienteService.clienteId();
      dados['CLIENTE_NOME'] = this.ambienteService.clienteNome();
      dados['VERSAO_SISTEMA'] = '';
      dados['VERSAO_BUILD'] = '';

      const resposta: Resposta = new Resposta('Retorno das variaveis do projeto.', [dados]);
      return resposta;
  }
  
}

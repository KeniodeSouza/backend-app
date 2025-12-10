import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutenticacaoService } from './business/autenticacao.service';
import { AutenticacaoController } from './controller/autenticacao.controller';
import { AutenticadorAdapter } from './business/adapter/autenticador.adapter';
import { UsuarioRepository } from './business/repository/usuario.repository';
import { PerfilRepository } from './business/repository/perfil.repository';
import { ClienteController } from './controller/cliente.controller';
import { DependenciaController } from './controller/dependencia.controller';
import { DependenciaService } from './business/dependencia.service';
import { TelefoniaCentralizadoService } from './business/telefonia-centralizado.service';
import { TelefoniaCentralizadoController } from './controller/telefonia-centralizado.controller';
import { TelefoniaCentralizadoAdapter } from './business/adapter/telefoniaCentralizada/telefoniaCentralizada.adapter';
import { GatewayController } from './controller/gateway.controller';
import { GatewayService } from './business/gateway.service';
import { PabxLegadoService } from './business/pabxLegado.service';
import { PabxLegadoAdapter } from './business/adapter/telefoniaCentralizada/pabxLegado.adapter';
import { RamalService } from './business/ramal.service';
import { RamalAdapter } from './business/adapter/telefoniaCentralizada/ramal.adapter';
import { DacAdapter } from './business/adapter/telefoniaCentralizada/dac.adapter';
import { DacService } from './business/dac.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DependenciaAdapter } from './business/adapter/dependencia.adapter';
import { GatewayAdapter } from './business/adapter/telefoniaCentralizada/gateway.adapter';
import { SolicitacaoServicoService } from './business/solicitacao-servico.service';
import { ServicoAdapter } from './business/adapter/solicitacao-servico/servico.adapter';
import { TagAdapter } from './business/adapter/solicitacao-servico/tag.adapter';
import { SolicitacaoTagService } from './business/solicitacao-tag.service';
import { SolicitacaoServicoController } from './controller/solicitacao-servico.controller';
import { ClienteApiService } from './business/cliente-api.service';
import { ClientesApiAdapter } from './business/adapter/clientes-api.adapter';
import { EnderecoAdapter } from './business/adapter/endereco.adapter';
import { EnderecoController } from './controller/endereco.controller';
import { EnderecoService } from './business/endereco.service';
import { ClickToCallService } from './business/click-to-call.service';
import { ClickToCallController } from './controller/click-to-call.controller';
import { TelefoniaApiAdapter } from './business/adapter/telefonia-api.adapter';
import { GravacaoService } from './business/gravacao.service';
import { GravacaoAdapter } from './business/adapter/gravacao.adapter';
import { AudioBidirecionalController } from './controller/audio-bidirecional.controller';
import { AudioBidirecionalService } from './business/audio-bidirecional.service';
import { PesquisaSatisfacaoController } from './controller/pesquisa-satisfacao.controller';
import { PesquisaSatisfacaoAdapter } from './business/adapter/pesquisa-satisfacao.adapter';
import { PesquisaSatisfacaoService } from './business/pesquisa-satisfacao.service';
import { AudioBidirecionalAdapter } from './business/adapter/telefoniaCentralizada/audioBidirecional.adapter';
import { SolicitacaoTagController } from './controller/solicitacao-tag.controller';
import { SolicitacaoController } from './controller/solicitacao.controller';
import { SolicitacaoService } from './business/solicitacao.service';
import { SolicitacaoAdapter } from './business/adapter/solicitacao-servico/solicitacao.adapter';
import { DashboardWebphoneController } from './controller/dashboard-webphone.controller';
import { DashboardWebphoneService } from './business/dashboard-webphone.service';
import { LogConexaoUsuarioAdapter } from './business/adapter/webphone/log-conexao-usuario.adapter';
import { TelefoniaDistribuidoController } from './controller/telefonia-distribuido.controller';
import { TelefoniaDistribuidoBusiness } from './business/telefonia-distribuido.business';
import { TelefoniaDistribuidoAdapter } from './business/adapter/telefonia-distribuido/telefonia-distribuido.adapter';
import { GravacaoController } from './controller/gravacao.controller';
import { PermissaoRepository } from './business/repository/permissao.repository';
import { AlertaUsuarioController } from './controller/alerta-usuario.controller';
import { AlertaUsuarioService } from './business/alerta-usuario.service';
import { AlertaUsuarioRepository } from './business/repository/alerta-usuario.repository';

import {
  AutenticacaoMiddleware, AutenticadorTokenAdapter, CacheRepository, ClienteMiddleware,
  AmbienteService, AmbientePorClienteRequest, ClientesAdapter, ClienteService, ConexaoAdapter, ConfiguradorRepository, ControllerUtil,
  CriptoUtil, DatabaseUtil, LogsController, MigrationsController, SessionUtil, ValidacaoUtil,
  ShareModule, UtilitariosController, LogService
} from '@bbts/teya-webservice-node-lib';
import { RedePvvController } from './controller/rede-pvv.controller';
import { RedePvvAdapter } from './business/adapter/telefonia-distribuido/rede-pvv.adapter';
import { RedePvvService } from './business/rede-pvv.service';
import { DocumentoPvvService } from './business/documento-pvv.service';
import { DocumentoPvvAdapter } from './business/adapter/solicitacao-servico/documento-pvv.adapter';
import { DocumentoPvvController } from './controller/documento-pvv.controller';
  
@Module({
  imports: [
    ShareModule,
    TypeOrmModule.forRootAsync({
      imports: [ShareModule],
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      useFactory: (ambienteService: AmbienteService) => DatabaseUtil.getConnectionApp(ambienteService),
      inject: [AmbienteService],
    })
  ],
  controllers: [
    LogsController,
    MigrationsController,
    UtilitariosController,

    AppController,
    AutenticacaoController,
    DependenciaController,
    EnderecoController,
    ClienteController,
    TelefoniaCentralizadoController,
    GatewayController,
    SolicitacaoServicoController,
    SolicitacaoTagController,
    SolicitacaoController,
    ClickToCallController,
    AudioBidirecionalController,
    PesquisaSatisfacaoController,
    DashboardWebphoneController,
    TelefoniaDistribuidoController,
    GravacaoController,
    AlertaUsuarioController,
    RedePvvController,
    DocumentoPvvController
  ],
  providers: [
    AutenticadorTokenAdapter,
    
    AutenticadorAdapter,
    AppService,
    ClienteApiService,
    ClientesApiAdapter,
    AutenticacaoService,
    DependenciaService,
    PermissaoRepository,
    UsuarioRepository,
    DependenciaAdapter,
    EnderecoService,
    EnderecoAdapter,
    TelefoniaCentralizadoService,
    TelefoniaCentralizadoAdapter,
    PerfilRepository,
    GatewayService,
    GatewayAdapter,
    PabxLegadoService,
    PabxLegadoAdapter,
    SolicitacaoServicoService,
    ServicoAdapter,
    RamalService,
    RamalAdapter,
    DacService,
    DacAdapter,
    TagAdapter,
    SolicitacaoTagService,
    SolicitacaoService,
    SolicitacaoAdapter,
    ClickToCallService,
    AudioBidirecionalService,
    TelefoniaApiAdapter,
    PesquisaSatisfacaoAdapter,
    PesquisaSatisfacaoService,
    AudioBidirecionalAdapter,
    DashboardWebphoneService,
    LogConexaoUsuarioAdapter,
    TelefoniaDistribuidoBusiness,
    TelefoniaDistribuidoAdapter,
    GravacaoService,
    GravacaoAdapter,
    AlertaUsuarioService,
    AlertaUsuarioRepository,
    RedePvvAdapter,
    RedePvvService,
    DocumentoPvvService,
    DocumentoPvvAdapter
  ],
  exports: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ClienteMiddleware, AutenticacaoMiddleware)
      .forRoutes({ path: '*path', method: RequestMethod.ALL });
  }
}

import { Injectable, Logger } from "@nestjs/common";
import { AcessoNegadoException, AmbienteService, AutenticacaoSession, LogService, Paginacao, RespostaPaginada, ValidacaoUtil } from '@bbts/teya-webservice-node-lib';
import { AlertaUsuarioRepository } from "./repository/alerta-usuario.repository";
import { AlertaUsuarioRequest } from "../controller/requests/alerta-usuario.request";
import { AlertaUsuario } from "../model/alerta-usuario";
import { TipoAlertaEnum } from "src/model/enums/tipo-alerta.enum";
import { AutenticacaoService } from "./autenticacao.service";
import { Usuario } from "src/model/usuario";
import { AlertaUsuarioLidoRequest } from "src/controller/requests/alerta-usuario-lido.request";
import { PerfilEnum } from "src/model/enums/perfil.enum";

@Injectable()
export class AlertaUsuarioService {

    constructor(
        protected ambiente: AmbienteService,
        private autenticacaoService: AutenticacaoService,
        private alertaUsuarioRepository: AlertaUsuarioRepository,
        private logService: LogService
    ) { }

    public async retornarPorUsuarioLimitado(usuarioAutenticado: AutenticacaoSession): Promise<any[]>{
        if(usuarioAutenticado == null){
            throw new AcessoNegadoException('Usuário deve estar logado para poder efetuar esta ação.');
        }

        let alertas: AlertaUsuario[] = await this.alertaUsuarioRepository.retornarUltimosPorUsuarioLimitado(usuarioAutenticado.matricula);
        const totalNaoLidos = alertas.filter(alerta => alerta.lido === false).length;

        if (alertas.length > 5) {
            alertas = alertas.slice(-5);
        }

        return [{
            'quantidadeNaoLido': totalNaoLidos,
            'dados': alertas
        }];
    }

    public async filtrar(dto: AlertaUsuarioRequest, usuarioAutenticado: AutenticacaoSession): Promise<RespostaPaginada<AlertaUsuario>>{
        if(usuarioAutenticado == null){
            throw new AcessoNegadoException('Usuário deve estar logado para poder efetuar esta ação.');
        }

        let lista: any;
        if(dto.id) {
            lista = await this.alertaUsuarioRepository.buscaPorIdPaginado(dto.id);
        }else {
            lista = await this.alertaUsuarioRepository.filtrar(usuarioAutenticado.matricula, dto.pagina, dto.tamanho);
        }

        return {
            paginacao: lista.paginacao,
            dados: lista.dados
        };
    }

    public async marcarLidos(alertaUsuarioLidoRequest: AlertaUsuarioLidoRequest) {
        await this.alertaUsuarioRepository.marcarLidos(alertaUsuarioLidoRequest.ids);
    }

    public async criarAlertaBoasVindas(usuarioAutenticado: AutenticacaoSession) {
        if(usuarioAutenticado == null){
            return;
        }

        const alertasTipo: AlertaUsuario = await this.alertaUsuarioRepository.retornarUltimoPorUsuarioETipo(usuarioAutenticado.matricula, TipoAlertaEnum.BOAS_VINDAS);
        if(alertasTipo && alertasTipo != null) {
            return;
        }

        let nome = usuarioAutenticado.nome ?? usuarioAutenticado.nomeCompleto;
        nome = nome ?? usuarioAutenticado.nomeEfetivo;
        nome = nome ?? usuarioAutenticado.matricula;
        
        let descricao = `Olá ${nome}, bem-vindo ao Sistema Gerenciamento de Telefonia. Aqui neste menu aparecerá alertas, avisos e informações de sistema. Confira seus dados no menu de usuário no lado direito superior.`;
        const msgPerfilInicial = `O seu perfil atualmente é Coladorador, você ainda não está ativo para acessar aos demais menus do sistema. Procure seu gestor e solicite alteração do seu perfil.`

        if( usuarioAutenticado.idPerfil == PerfilEnum.COLABORADOR ){
            descricao+=' '+msgPerfilInicial;
        } 

        const alerta: AlertaUsuario = new AlertaUsuario();
        alerta.titulo = 'Bem-vindo ao SGT';
        alerta.descricao = descricao;
        alerta.detalhes = null;
        alerta.lido = false;
        alerta.progresso = null;
        alerta.sucesso = null;
        alerta.tipo = TipoAlertaEnum.BOAS_VINDAS;
        alerta.idUsuario = usuarioAutenticado.idUsuario;
        alerta.matricula = usuarioAutenticado.matricula;

        await this.salvarAlerta(alerta);
    }

    public async criarAlertaSistemaTodosUsuarios(titulo: string, descricao: string, detalhes: string, sucesso: boolean = null, progresso: number = null) {
        const usuarios:Usuario[] = await this.autenticacaoService.retornarTodosUsuarios();

        usuarios.forEach(usuario => {
            const alerta: AlertaUsuario = new AlertaUsuario();
            alerta.titulo = titulo;
            alerta.descricao = descricao;
            alerta.detalhes = detalhes;
            alerta.lido = false;
            alerta.progresso = progresso;
            alerta.sucesso = sucesso;
            alerta.tipo = TipoAlertaEnum.SISTEMA;
            alerta.idUsuario = usuario.id;
            alerta.matricula = usuario.matricula;

            this.salvarAlerta(alerta);
        });
    }

    private async salvarAlerta(alerta: AlertaUsuario) {
        try{
            await this.alertaUsuarioRepository.salvar(alerta);
        }catch(e) {
            //nope
        }
    }

}
import { Injectable } from "@nestjs/common";
import { Perfil } from "src/model/perfil";
import { Usuario } from "src/model/usuario";
import { AutenticadorAdapter } from "./adapter/autenticador.adapter";
import { LoginRequest } from "src/controller/requests/login.request";
import { PerfilRepository } from "./repository/perfil.repository";
import { UsuarioRepository } from "./repository/usuario.repository";
import { PerfilEnum } from "src/model/enums/perfil.enum";
import { AtualizarUsuarioRequest } from "src/controller/requests/atualizar.usuario.request";
import { AcessoNegadoException, AmbienteService, AutenticacaoSession, LogService, ValidacaoUtil } from "@bbts/teya-webservice-node-lib";
import { PermissaoRepository } from "./repository/permissao.repository";
import { DependenciaAdapter } from "./adapter/dependencia.adapter";
import { DependenciaService } from "./dependencia.service";

@Injectable()
export class AutenticacaoService {

    constructor(
        private ambiente: AmbienteService,
        private validacaoUtil: ValidacaoUtil,
        private autenticadorAdapter: AutenticadorAdapter,
        private perfilRepository: PerfilRepository,
        private permissaoRepository: PermissaoRepository,
        private usuarioRepository: UsuarioRepository, 
        private dependenciaService: DependenciaService,
        private logService: LogService
    ) { }

    public async loginLdap(usuario: string, senha: string){
        return await this.autenticadorAdapter.login(usuario, senha);
    }

    public async atualizaPorMatricula(atualizarUsuarioDTO: AtualizarUsuarioRequest): Promise<Usuario> {
        const usuario: Usuario = await this.retornarUsuarioPorMatricula(atualizarUsuarioDTO.matricula);

        if(!usuario){
            throw new Error("Nenhum Usuário corresponde a essa matricula: ")
        }

        usuario.ativo = atualizarUsuarioDTO.ativo;
        usuario.perfil.id = atualizarUsuarioDTO.perfil;
        usuario.uor = atualizarUsuarioDTO.uor;

        await this.usuarioRepository.salvar(usuario);

        return usuario;
    }

    public async retornarTodosPerfis(): Promise<Perfil[]> {
         return await this.perfilRepository.retornarTodos();
    }

    public async retornarTodosUsuarios(): Promise<Usuario[]> {
         return await this.usuarioRepository.retornarTodos();
    }

    public async retornarTodosUsuariosPorPagina(page: number, limit: number, nome?: string, matricula?: string): Promise<{usuarios: Usuario[], total: number}> {
        return await this.usuarioRepository.retornarTodosPorPagina(page, limit, nome, matricula);
    }

    public async retornarPerfilPorId(id: number): Promise<Perfil | null> {
        return await this.perfilRepository.retornarPorId(id);
    }

    public async retornarUsuarioPorId(id: number): Promise<Usuario | null> {
        return await this.usuarioRepository.retornarPorId(id);
    }

    public async deletarUsuario(id: number) {
        await this.usuarioRepository.deletar(id);
    }

    public async retornarUsuarioPorMatricula(matricula: string): Promise<Usuario | null> {
        return await this.usuarioRepository.retornarPorMatricula(matricula);
    }

    public async retornarUsuarioTokenJwt(tokenJwt): Promise<any[]> {
        const dados = await this.autenticadorAdapter.usuarioTokenJwt(tokenJwt);
        return dados;
    }

    public async retornarUsuarioETokenSSO(code): Promise<any[]> {
        const dados = await this.autenticadorAdapter.usuarioTokenSSO(code);
        return dados;
    }

    public invalidar(token) {
        this.autenticadorAdapter.remover(token);
    }

    public async retornarPermissoes(idPerfil: number): Promise<String[]>{
        return await this.permissaoRepository.retornarPorIdPerfil(idPerfil);
    }

    public async validarESalvarLocalmente(request: LoginRequest): Promise<AutenticacaoSession> {
        const usuarioToken = this.converterTokenEmUsuario(request.token);

        if(!usuarioToken.codigoUor){
            const usuario = await this.retornarUsuarioPorMatricula(usuarioToken.login);
            usuarioToken.codigoUor = usuario.uor;
        }

        const dependencia = await this.dependenciaService.retornarDependenciasPorUor(usuarioToken.codigoUor);

        let usuarioBase: Usuario = await this.salvarBanco(usuarioToken, dependencia);
        const permissoes: String[] = await this.retornarPermissoes(usuarioBase.perfil.id);
        return this.converterAuthSession(usuarioBase, usuarioToken, request.token, permissoes, dependencia);
    }

    private async salvarBanco(usuarioToken: any, dependencia): Promise<Usuario> {
        let usuarioBanco = await this.retornarUsuarioPorMatricula(usuarioToken.matricula);
        
        if (this.validacaoUtil.vazioNulo(usuarioBanco)) {
            usuarioBanco = await this.novo(usuarioToken.nome, usuarioToken.nomeCompleto, usuarioToken.email,
                usuarioToken.matricula, usuarioToken.telefone, usuarioToken.codigoUor,
                usuarioToken.codigoDependencia, dependencia);

        } else if(!usuarioBanco.ativo) {
            throw new AcessoNegadoException('Usuário inativado, entre em contato com seu gestor!');

        } else {
            usuarioBanco.uor = usuarioToken.codigoUor;
            usuarioBanco.idDependencia = (dependencia != null) ? dependencia.id : usuarioToken.codigoDependencia;
            await this.usuarioRepository.salvar(usuarioBanco);
        }
        return usuarioBanco;
    }

    private async novo(nome, nomeCompleto, email, matricula, telefone, uor, codigoDependencia, dependencia): Promise<Usuario> {
        const usuario = new Usuario();
        usuario.nome = (this.validacaoUtil.vazioNulo(nome) ? nomeCompleto : nome);
        usuario.email = email;
        usuario.matricula = matricula;
        usuario.telefone = telefone;
        usuario.uor = uor;
        usuario.idDependencia = (dependencia != null) ? dependencia.id : codigoDependencia;

        const perfil: Perfil = await this.retornarPerfilPorId(parseInt(this.ambiente.get('PERFIL_PADRAO_CADASTROS')));
        usuario.perfil = perfil;

        await this.usuarioRepository.salvar(usuario);
        return usuario;
    }

    public converterTokenEmUsuario(token: string) {
        token = token.trim();
        const parts: string[] = token.split(".");

        const header = parts[0].trim();
        const payload = parts[1].trim();
        const signature = parts[2].trim();

        const usuario = Buffer.from(payload, 'base64').toString('binary'); //decode
        return JSON.parse(usuario);
    }

    private converterAuthSession(usuario: Usuario, usuarioToken: any, token: string, permissoes: String[], dependencia): AutenticacaoSession {
        const autenticador = new AutenticacaoSession();
        autenticador.idUsuario = usuario.id;
        autenticador.senha = usuarioToken.senha;
        autenticador.nome = usuario.nome;
        autenticador.nomeCompleto = usuarioToken.nomeCompleto != null ? usuarioToken.nomeCompleto : '';
        autenticador.email = usuario.email;
        autenticador.matricula = usuario.matricula;
        autenticador.uor = usuario.uor;
        autenticador.idDependencia = usuario.idDependencia;
        autenticador.nomeDependencia = (dependencia != null) ? dependencia.descricao : '(sem dependência)';
        autenticador.codigoDependencia = (dependencia != null) ? dependencia.prefixo : usuarioToken.codigoDependencia;
        autenticador.idPerfil = usuario.perfil.id;
        autenticador.nomePerfil = usuario.perfil.nome;
        autenticador.isAdmin = usuario.perfil.id === PerfilEnum.ADMINISTRADOR;
        autenticador.uf = usuarioToken.uf != null ? usuarioToken.uf : dependencia?.municipio?.uf?.sigla;
        autenticador.token = token;
        autenticador.permissoes = permissoes;

        return autenticador;
    }

}
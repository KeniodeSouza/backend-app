import { Injectable } from "@nestjs/common";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { CadastrarSolicitacaoRequest } from "src/controller/requests/solicitacao.request";
import { UsuarioRepository } from "src/business/repository/usuario.repository";
import { Usuario } from "src/model/usuario";
import { AtualizarDependenciaPagadoraRequest } from "src/controller/requests/atualizar-dependnecia-pagadora.request";

@Injectable()
export class SolicitacaoAdapter {

    constructor(private ambienteService: AmbienteService,
                private conexaoAdapter: ConexaoAdapter,
                private usuarioRepository: UsuarioRepository,
                private logService: LogService) {}

    public async listar(): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao';

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async listarTodos(page: number, perPage: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao/listar?page='+page+'&perPage='+perPage;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async listarPorFiltro(page: number, perPage: number, filtro: any): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao/listarFiltro?page='+page+'&perPage='+perPage;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, filtro);
        return resposta;
    }

    public async listarById(id: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/solicitacao/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async cadastarSolicitacao(dados: CadastrarSolicitacaoRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }   
    
    public async tipoAtendimento(): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao/tipoAtendimento';

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async pendenciaByIdSolicitacao(idSolicitacao: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/solicitacao/pendencia/${idSolicitacao}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async retornarUsuarioPorMatricula(matricula: string): Promise<Usuario | null> {
        return await this.usuarioRepository.retornarPorMatricula(matricula);

    }

    public async atualizarDependenciaPagadora(dados: AtualizarDependenciaPagadoraRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/solicitacao/pagadora'

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dados);
        return resposta;
    }

    public async buscaDadosDepenenciaPagadora(id: number): Promise<any[]> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/solicitacao/pagadora/${id}`

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

}

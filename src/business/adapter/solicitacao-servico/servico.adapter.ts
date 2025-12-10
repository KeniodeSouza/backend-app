import { Injectable } from "@nestjs/common";
import { AtualizarServicoRequest, EncerrarServicoRequest, FiltroServicoRequest, InativarServicoValorRequest, ServicoRequest, ServicoValorRequest } from "src/controller/requests/gestao.servico.request";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class ServicoAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async listarServicos(): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servico';

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async listarServicosPorFiltro(page: number, perPage: number, filtro: FiltroServicoRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servico/listarFiltro?page='+page+'&perPage='+perPage;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, filtro);
        return resposta;
    }

    public async buscarServicoPorId(id: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/servico/buscarPorId/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async buscarServicoPorNome(nome: string): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/servico/buscarPorNome/${nome}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async cadastrarServico(dados: ServicoRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servico/cadastrar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

    public async atualizarServico(dados: AtualizarServicoRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servico/atualizar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

    public async encerrarServico(dados: EncerrarServicoRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servico/encerrar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

    /*
    * Procedimentos do Serviço Valor:
    */
    public async listarServicosValoresPorServico(page: number, perPage: number, idServico: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/servicoValor/listarPorServico?page=${page}&perPage=${perPage}&idServico=${idServico}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async buscarServicoValorPorId(id: number, idServico: number): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + `/servicoValor/buscarPorId/${id}/${idServico}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta;
    }

    public async cadastrarServicoValor(dados: ServicoValorRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servicoValor/cadastrar';

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

    public async inativarServicoValor(dados: InativarServicoValorRequest): Promise<Resposta> {
        const url = this.ambienteService.get('WEBSERVICE_SOLICITACAO_SERVICO') + '/servicoValor/inativar'

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, dados);
        return resposta;
    }

}

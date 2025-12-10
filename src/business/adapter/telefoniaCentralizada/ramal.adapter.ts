import { Injectable } from "@nestjs/common";
import { CadastroRamalRequest } from "src/controller/requests/ramal/cadastro.ramal.request";
import { PesquisaRamalRequest } from "src/controller/requests/ramal/pesquisa.ramal.request";
import { AmbienteService, ConexaoAdapter, LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class RamalAdapter {

    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter, private logService: LogService) {}

    public async cadastroRamal(body: CadastroRamalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal`;

        const resposta: Resposta = await this.conexaoAdapter.sendPost(url, '', {}, body);
        return resposta.lista;
    }

    public async atualizarRamal(id: string, body: CadastroRamalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/${id}`;

        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, body);
        return resposta.lista;
    }

    public async listarRamais(pagina: number, tamanho: number): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, { pagina, tamanho });

        return [resposta.lista, resposta.paginacao];
    }

    public async buscarPorUuid(uuid: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/${uuid}`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url);
        return resposta.lista;
    }

    public async excluirPorUuid(uuid: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/${uuid}`;

        const resposta: Resposta = await this.conexaoAdapter.sendDelete(url);
        return resposta.lista;
    }

    public async buscarPorFiltro(pesquisa: PesquisaRamalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/pesquisar`;

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, pesquisa);

        return [resposta.lista, resposta.paginacao];
    }

    public async buscarRamaisPermitidos(id: any, extensionUuid: any, matricula: any, ramal: any, page: any, limit: any): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/permitidos/pesquisar`;


        if (page) {
            url = url + "?page=" + page
        }

        if (limit) {
            url = url + "&limit=" + limit
        }

        if (id) {
            url = url + "&id=" + id
        }

        if (ramal) {
            url = url + "&ramal=" + ramal
        }

        if (extensionUuid) {
            url = url + "&extensionUuid=" + extensionUuid
        }

        if (matricula) {
            url = url + "&matricula=" + matricula
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, {});

        return [resposta.lista, resposta.paginacao];
    }

    public async buscarUsurioscomRamaisPermitidos(page: any, limit: any, busca: string, matriculaRamalLogado: string): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/usuarios/ramal/permitidos/paginado`;

        if (page) {
            url = url + "?pagina=" + page
        }

        if (limit) {
            url = url + "&tamanho=" + limit
        }

        if (busca) {
            url = url + "&busca=" + busca
        }

        if (matriculaRamalLogado) {
            url = url + "&matriculaRamalLogado=" + matriculaRamalLogado
        }

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, {});

        return [resposta.lista, resposta.paginacao];
    }

    public async ramaisPorFiltroPaginado(nomeFiltro: string, logado: string, pagina: number, tamanho: number): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/paginado?matriculaLogado=${logado}&pagina=${pagina}&tamanho=${tamanho}`;
        const buscarPresence = false;
        const buscarNaoPerturbe = true;

        if (nomeFiltro) {
            url += `&filtro=${nomeFiltro}`;
        }
        
        url += `&buscarPresence=${buscarPresence}&buscarNaoPerturbe=${buscarNaoPerturbe}`;
    
        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '');
        return [resposta.lista, resposta.paginacao];
    }

    public async alterarRamaisPermitidos(body: CadastroRamalRequest): Promise<any[]> {
        let url = this.ambienteService.get('WEBSERVICE_TELEFONIA_CENTRALIZADO') + `/telefonia/ramal/permitidos/atualizar`;
        const resposta: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, body);
        return resposta.lista;
    }
}
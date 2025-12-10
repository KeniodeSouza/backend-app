import { CadastroRamalRequest } from 'src/controller/requests/ramal/cadastro.ramal.request';
import { Injectable } from '@nestjs/common';
import { RamalAdapter } from './adapter/telefoniaCentralizada/ramal.adapter';
import { PesquisaRamalRequest } from 'src/controller/requests/ramal/pesquisa.ramal.request';
import { AutenticacaoService } from './autenticacao.service';
import { DependenciaService } from './dependencia.service';
import { TipoRamalEnum } from 'src/controller/requests/ramal/enum/tipo-ramal.enum';
import { LogService } from '@bbts/teya-webservice-node-lib';
import { AudioBidirecionalService } from './audio-bidirecional.service';

@Injectable()
export class RamalService {

    constructor(private ramalAdapter: RamalAdapter, 
                private autenticadorService: AutenticacaoService, 
                private dependenciaService: DependenciaService, private logService: LogService,
                private audioBidirecionalService: AudioBidirecionalService
            ) { }

    public async cadastroRamal(dto: CadastroRamalRequest): Promise<any[]> {

        if (dto.tipo === TipoRamalEnum.WEBPHONE) {
            const autenticadorList: any[] = await this.validaRamalWebphone(dto.extension, dto.senha);
            const usuarioAutenticador = autenticadorList[0];

            dto.categoria_ligacao = usuarioAutenticador.categoriaLigacao;

            const dependenciaList = await this.dependenciaService.retornarDependenciasPorUor(usuarioAutenticador.codigoUor);
            if (dependenciaList.length > 0) {
                const dependencia = dependenciaList[0];
                dto.uor = dependencia.uor;
                dto.prefixo = dependencia.prefixo;
            }
        }

        if(dto.tipo === TipoRamalEnum.AUDIO_BIDIRECIONAL){
            return await this.audioBidirecionalService.cadastroRamal(dto);
        }

        return await this.ramalAdapter.cadastroRamal(dto);
    }


    public async atualizarRamal(id: string, dto: CadastroRamalRequest): Promise<any[]> {

        if (dto.tipo === TipoRamalEnum.WEBPHONE) {
            const autenticadorList: any[] = await this.validaRamalWebphone(dto.extension, dto.senha);
            const usuarioAutenticador = autenticadorList[0];

            dto.categoria_ligacao = usuarioAutenticador.categoriaLigacao;

            const dependenciaList = await this.dependenciaService.retornarDependenciasPorUor(usuarioAutenticador.codigoUor);
            if (dependenciaList.length > 0) {
                const dependencia = dependenciaList[0];
                dto.uor = dependencia.uor;
                dto.prefixo = dependencia.prefixo;
            }
        }

        if(dto.tipo === TipoRamalEnum.AUDIO_BIDIRECIONAL){
            return await this.audioBidirecionalService.atualizarRamal(id, dto);
        }

        return await this.ramalAdapter.atualizarRamal(id, dto);
    }

    public async listarRamais(pagina: number, tamanho: number): Promise<any[]> {
        const [lista, paginacao] = await this.ramalAdapter.listarRamais(pagina, tamanho);
    
        lista.forEach(ramal => {
            ramal.password = null;
            Object.keys(ramal).forEach(key => {
                if (ramal[key] === 'true') ramal[key] = true;
                if (ramal[key] === 'false') ramal[key] = false;
            });
        });
    
        return [lista, paginacao];
    }
    
    public async buscarPorUuid(uuid: string): Promise<any[]> {
        const ramal = await this.ramalAdapter.buscarPorUuid(uuid);
    
        ramal.forEach(item => {
            Object.keys(item).forEach(key => {
                if (item[key] === 'true') item[key] = true;
                if (item[key] === 'false') item[key] = false;
            });
        });
    
        return ramal;
    }
    
    
    public async excluirPorUuid(uuid: string): Promise<any[]> {
        return await this.ramalAdapter.excluirPorUuid(uuid);
    }

    private async validaRamalWebphone(usuario: string, senha: string): Promise<any[]> {
        return await this.autenticadorService.loginLdap(usuario, senha);
    }

    public async buscarPorFiltro(pesquisa: PesquisaRamalRequest): Promise<any[]> {

        if(pesquisa.origem !== 'null' && pesquisa.origem === TipoRamalEnum.AUDIO_BIDIRECIONAL){
            return await this.audioBidirecionalService.buscarPorFiltro(pesquisa);
        }

        for (let key in pesquisa) {
            if (pesquisa[key] === 'null') delete pesquisa[key];
        }

        const [lista, paginacao] = await this.ramalAdapter.buscarPorFiltro(pesquisa);

        lista.forEach(ramal => {
            ramal.password = null;
            Object.keys(ramal).forEach(key => {
                if (ramal[key] === 'true') ramal[key] = true;
                if (ramal[key] === 'false') ramal[key] = false;
            });
        });

        return [lista, paginacao];
    }

    public async buscarRamaisPermitidos(id: any, extensionUuid: any, matricula: any, ramal: any, page: any, limit: any): Promise<any[]> {
        return await this.ramalAdapter.buscarRamaisPermitidos(id, extensionUuid, matricula, ramal, page, limit)
    }

    public async buscarUsurioscomRamaisPermitidos(page: any, limit: any, busca: string, matriculaRamalLogado: string): Promise<any[]> {
        return await this.ramalAdapter.buscarUsurioscomRamaisPermitidos(page, limit, busca, matriculaRamalLogado)
    }

    public async alterarRamaisPermitidos(body: any): Promise<any[]> {
        return await this.ramalAdapter.alterarRamaisPermitidos(body)
    }

    public async buscarContatos(page: any, limit: any, busca: string, matriculaRamalLogado: string): Promise<any[]> {
        return await this.ramalAdapter.ramaisPorFiltroPaginado(busca, matriculaRamalLogado, page, limit);
    }
}
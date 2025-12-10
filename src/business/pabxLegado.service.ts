import { Injectable } from '@nestjs/common';
import { PabxLegadoAdapter } from './adapter/telefoniaCentralizada/pabxLegado.adapter';
import { listarPabxLegadosRequest } from 'src/controller/requests/pabx-legados/listar.pabx.legados.request';
import { CadastrareAtualizarPabxLegadosRequest } from 'src/controller/requests/pabx-legados/cadastrar.pabx.legados.request';
import { LogService } from '@bbts/teya-webservice-node-lib';

@Injectable()
export class PabxLegadoService {

    constructor(private adapter : PabxLegadoAdapter, private logService: LogService) { }

    public async listarPabxLegados(dados: listarPabxLegadosRequest): Promise<any[]> {
        const retorno = await this.adapter.listarPabxLegados(dados);
        return retorno;
    }

    public async cadastrarPabxLegados(dados: CadastrareAtualizarPabxLegadosRequest): Promise<any[]> {
        const retorno = this.adapter.cadastrarPabxLegados(dados);
        return retorno;
    }

    public async atualizarPabxLegados(dados: CadastrareAtualizarPabxLegadosRequest): Promise<any[]> {
        const retorno = this.adapter.atualizarPabxLegados(dados);
        return retorno;
    }
}
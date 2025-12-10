import { Injectable } from '@nestjs/common';
import { DacAdapter } from './adapter/telefoniaCentralizada/dac.adapter';
import { LogService } from '@bbts/teya-webservice-node-lib';

@Injectable()
export class DacService {

    constructor(private dacAdpter: DacAdapter, private logService: LogService) { }

    public async retornaFilas(page: number, limit: number, id: string, nome: string, apelido: string, dominioUUID: any): Promise<any[]> {
        return this.dacAdpter.buscarPorFiltro(page, limit, id, nome, apelido, dominioUUID);
    }

    public async excluirFila(id: any): Promise<any[]> {
        return this.dacAdpter.excluirPorId(id);
    }

    public async adicionarFila(body: any): Promise<any[]> {
        return this.dacAdpter.adicionarFila(body);
    }

    public async atualizarFila(id: any, body: any): Promise<any[]> {
        return this.dacAdpter.atualizarFila(id, body);
    }
}
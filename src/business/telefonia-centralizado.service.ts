import { AmbienteService, LogService } from '@bbts/teya-webservice-node-lib';
import { TelefoniaCentralizadoAdapter } from './adapter/telefoniaCentralizada/telefoniaCentralizada.adapter';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TelefoniaCentralizadoService {

    constructor(protected ambienteService: AmbienteService, private telefoniaCentralizadoAdapter: TelefoniaCentralizadoAdapter, private logService: LogService) { }

    public async retornaDominios(): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.retornaDominios();
    }

    public async retornarNumeroImpessoalUsuarios(page: number, limit: number): Promise<any[]> {

        return this.telefoniaCentralizadoAdapter.retornarNumeroImpessoalUsuarios(page, limit);
    }

    public rettornarNumeroImpessoalUsuarioPorDominio(dominio: string, matriculaApelido: string, page: number, limit: number): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.rettornarNumeroImpessoalUsuarioPorDominio(dominio, matriculaApelido, page, limit);
    }

    public desvincularNumeroImpessoal(body): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.desvincularNumeroImpessoal(body);
    }

    public vincularNumeroImpessoal(body): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.vincularNumeroImpessoal(body);
    }

    public retornarTroncoPorUf(uf: string): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.retornarTroncoPorUf(uf);
    }

    public async retornarTodosNumerosTronco(): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.retornarTodosNumerosTronco()
    }

    public async retornarTodosNumerosFiltro(id: number, ddr: string, numerotronco: number, ambiente: string, page: number = 1, limit: number = 10, envfilter: boolean): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.retornarTodosNumerosPorDdr(id, ddr, numerotronco, ambiente, page, limit, envfilter)
    }
    public async adicionarNumeroTronco(ddr: string, numerotronco: string, ambiente: string, uf: string): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.adicionarNumeroTronco(ddr, numerotronco, ambiente, uf)
    }
    public async atualizarNumeroTronco(id: number, ddr: number, numerotronco: number, ambiente: string, uf: string): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.atualizarNumeroTronco(id, ddr, numerotronco, ambiente, uf)
    }
    public async deletarNumeroTronco(id: number): Promise<any[]> {
        return this.telefoniaCentralizadoAdapter.deletarNumeroTronco(id)
    }
}

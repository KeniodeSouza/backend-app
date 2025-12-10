import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { DependenciaAdapter } from "./adapter/dependencia.adapter";

@Injectable()
export class DependenciaService {

    constructor(private dependenciaAdapter: DependenciaAdapter, private logService: LogService) { }

    public async retornaTodasDependencia(page: number, limit: number): Promise<any[]> {
        return await this.dependenciaAdapter.retornaTodasDependencia(page, limit);
    }

    public async retornaTodasDependenciaFiltrar(page: number, limit: number, uor?: string, uf?: string, nome?: string, prefixo?: string, sb?: string): Promise<any[]> {
        return await this.dependenciaAdapter.retornaTodasDependenciaFiltrada(page, limit, uor, uf, nome, prefixo, sb);
    }

    public async retornarDependenciasPorUor(uor: string): Promise<any|null> {
        const dependencias = await this.dependenciaAdapter.retornarDependenciasPorUor(uor);
        if (dependencias && dependencias.length > 0) {
            return dependencias[0];
        }
        return null;
    }

    public async retornarDependenciasPorNome(dependencia: string): Promise<any[]> {
        return await this.dependenciaAdapter.retornarDependenciasPorNome(dependencia);
    }

    public async atualizarDependenciaPorUor(emailResponsavel:string, uor:string, descricao:string, sb:string, prefixo:string, responsavel:string){
        return await this.dependenciaAdapter.atualizarDependenciaPorUor(emailResponsavel, uor, descricao, sb, prefixo, responsavel);
    }

    public async criarDependenciaPorUor(emailResponsavel:string, uor:string, descricao:string, sb:string, prefixo:string, responsavel:string){
        return await this.dependenciaAdapter.criarDependenciaPorUor(emailResponsavel, uor, descricao, sb, prefixo, responsavel);
    }

    public async retornarDependenciasPorId(id: string): Promise<any[]> {
        return await this.dependenciaAdapter.retornarDependenciasPorId(id);
    }

}
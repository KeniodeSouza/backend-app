import { Injectable } from "@nestjs/common";
import { Perfil } from "src/model/perfil";
import { ConfiguradorRepository, LogService } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class PerfilRepository {

    constructor(private configuradorRepository: ConfiguradorRepository, private logService: LogService) {}
        
    public async retornarTodos(): Promise<Perfil[]> {
        return await this.configuradorRepository.find(Perfil);
    }

    public async retornarPorId(id: number): Promise<Perfil | null> {
        return await this.configuradorRepository.findOneBy(Perfil, { id });
    }
}
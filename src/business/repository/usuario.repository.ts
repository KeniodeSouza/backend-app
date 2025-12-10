import { Injectable } from "@nestjs/common";
import { ILike, Like } from "typeorm";
import { Usuario } from "src/model/usuario";
import { ConfiguradorRepository, LogService } from "@bbts/teya-webservice-node-lib";

@Injectable()
export class UsuarioRepository {

    constructor(private configuradorRepository: ConfiguradorRepository, private logService: LogService) {}

    public async retornarTodos(): Promise<Usuario[]> {
        return await this.configuradorRepository.find(Usuario);
    }

    public async retornarTodosPorPagina(page: number, limit: number, nome?: string, matricula?: string): Promise<{usuarios: Usuario[], total: number}> {
        const conn = await this.configuradorRepository.connectionApp();
        const whereConditions: any = {};
        
        if (nome) {
            whereConditions.nome = ILike(`%${nome}%`);
        }
        
        if (matricula) {
            whereConditions.matricula = ILike(`%${matricula}%`); ;
        }
        
        const [usuarios, total] = await this.configuradorRepository.findAndCount(Usuario, {
            where: whereConditions,
            skip: (page - 1) * limit,
            take: limit,
        });
        return  {usuarios, total};
    }

    public async retornarPorId(id: number): Promise<Usuario | null> {
        return await this.configuradorRepository.findOneBy(Usuario, { id });
    }

    public async deletar(id: number): Promise<void> {
        await this.configuradorRepository.delete(Usuario, { id });
    }

    public async salvar(obj: Usuario): Promise<void> {
        await this.configuradorRepository.saveOrUpdate(Usuario, obj);
    }

    public async retornarPorMatricula(matricula: string): Promise<Usuario | null> {
        return await this.configuradorRepository.findOne(Usuario, {
            where: {
                matricula: ILike(`%${matricula}%`)
            }
        });
    }

}
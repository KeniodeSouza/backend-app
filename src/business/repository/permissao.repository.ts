import { Injectable } from "@nestjs/common";
import { ConfiguradorRepository } from '@bbts/teya-webservice-node-lib';

@Injectable()
export class PermissaoRepository {

    constructor(private configuradorRepository: ConfiguradorRepository) {}
    
    public async retornarPorIdPerfil(idPerfil: number): Promise<String[]> {
        const conn = await this.configuradorRepository.connectionApp();
        const queryBuilder = conn.createQueryRunner().manager.createQueryBuilder();

        const query = queryBuilder
        .select('acao')
        .from('tb_permissao', 'permissao')
        .where('permissao.perfil_id = :id', { id: idPerfil });

        const rotas: {acao: string}[] = await this.configuradorRepository.queryRawMany(conn, query);
        return rotas.map(rota => rota.acao);
    }
}
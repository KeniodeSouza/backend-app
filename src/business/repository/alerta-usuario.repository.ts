import { Injectable, Query } from "@nestjs/common";
import { DeleteResult } from "typeorm";
import { ConfiguradorRepository, Paginacao, RespostaPaginada } from '@bbts/teya-webservice-node-lib';
import { AlertaUsuario } from "../../model/alerta-usuario";
import { TipoAlertaEnum } from "../../model/enums/tipo-alerta.enum";

@Injectable()
export class AlertaUsuarioRepository {

    constructor(private configuradorRepository: ConfiguradorRepository) {}

    public async deletar(obj: AlertaUsuario): Promise<DeleteResult> {
        return await this.configuradorRepository.delete(AlertaUsuario, obj);
    }

    public async salvar(obj: AlertaUsuario): Promise<AlertaUsuario> {
        return await this.configuradorRepository.saveOrUpdate(AlertaUsuario, obj);
    }

    public async buscarPorIdUsuario(idUsuario: number): Promise<AlertaUsuario[]> {
        return await this.configuradorRepository.find(AlertaUsuario, {
            where: {
                idUsuario: idUsuario
            }
        });
    }

    public async marcarLidos(ids: number[]) {
        const conn = await this.configuradorRepository.connectionApp();
        const queryBuilder = conn.createQueryBuilder();

        await queryBuilder.update(AlertaUsuario).set({ lido: true }).where('id IN (:...ids)', { ids }).execute();

        await this.configuradorRepository.fecharConnection(conn);
    }

    public async buscaPorIdPaginado(id: number): Promise<RespostaPaginada<AlertaUsuario>> {
        let pagina: number = 1;
        const porPagina: number = 1;

        const conn = await this.configuradorRepository.connectionApp();
    
        const query = conn.getRepository(AlertaUsuario).createQueryBuilder('alertaUsuario')
            .where("alertaUsuario.id = :id", { id: id })
            .leftJoin('tb_usuarios', 'u', 'u.id = alertaUsuario.idUsuario')
            .addSelect(['u.nome', 'u.email', 'u.uor']);
    
        query.skip((pagina - 1) * porPagina).take(porPagina);
        const [alertas, totalItems] = await this.configuradorRepository.queryManyAndCount(conn, query)
        const totalPaginas = totalItems;
        const total = Math.ceil(totalPaginas / porPagina);
        const anterior = pagina > 1 ? pagina - 1 : null;       
        const proxima = pagina < total ? pagina + 1 : null;
            
        if(pagina > totalPaginas){
            pagina = totalPaginas;
        }

        if(pagina < 1){
            pagina = 1;
        }

        const paginacao = new Paginacao(proxima, total, anterior, totalItems);

        const resposta: RespostaPaginada<AlertaUsuario> = {
            paginacao: paginacao,
            dados: alertas
        }

        return resposta;
    }

    
    public async retornarUltimosPorUsuarioLimitado(matricula: string): Promise<AlertaUsuario[]> {
        const conn = await this.configuradorRepository.connectionApp();

        const rawQuery = `
            SELECT id, data_criacao as "dataCriacao", titulo, descricao, detalhes, tipo, progresso, sucesso, lido, matricula
            FROM tb_alerta_usuario
            WHERE matricula = $1
            ORDER BY 
                CASE 
                    WHEN lido = false THEN 0
                    ELSE 1
                END,
                CASE 
                    WHEN lido = false THEN data_criacao
                    ELSE NULL
                END ASC,
                CASE 
                    WHEN lido = true THEN data_criacao
                    ELSE NULL
                END DESC
            LIMIT CASE 
                    WHEN EXISTS (
                        SELECT 1 
                        FROM tb_alerta_usuario 
                        WHERE matricula = $2 AND lido = false
                    ) THEN NULL
                    ELSE 5
                END;
        `;

        const alertas = await conn.getRepository(AlertaUsuario).query(rawQuery, [matricula, matricula]);
        await this.configuradorRepository.fecharConnection(conn);
        return alertas;
    }
    
    public async retornarUltimoPorUsuarioETipo(matricula: string, tipo: TipoAlertaEnum): Promise<AlertaUsuario | null> {
        const conn = await this.configuradorRepository.connectionApp();
        
        const query = conn.getRepository(AlertaUsuario).createQueryBuilder('alertaUsuario')
            .where("alertaUsuario.matricula = :matricula", { matricula: matricula })
            .andWhere("UPPER(alertaUsuario.tipo) = :tipo", { tipo: tipo.trim().toUpperCase() })
            .orderBy('alertaUsuario.dataCriacao', 'DESC')
            .limit(1);
        
        return await this.configuradorRepository.queryGetOne(conn, query);
    }

    public async filtrar(matricula: string, pagina: number, porPagina: number): Promise<RespostaPaginada<AlertaUsuario>> {
        const conn = await this.configuradorRepository.connectionApp();
    
        const query = conn.getRepository(AlertaUsuario).createQueryBuilder('alertaUsuario')
            .where("LOWER(alertaUsuario.matricula) = :matricula", { matricula: matricula.trim().toLowerCase() })
            .leftJoin('tb_usuarios', 'u', 'u.id = alertaUsuario.idUsuario')
            .addSelect(['u.nome', 'u.email', 'u.uor']);
    
        query.skip((pagina - 1) * porPagina).take(porPagina);
        const [alertas, totalItems] = await this.configuradorRepository.queryManyAndCount(conn, query)
        const totalPaginas = totalItems;
        const total = Math.ceil(totalPaginas / porPagina);
        const anterior = pagina > 1 ? pagina - 1 : null;       
        const proxima = pagina < total ? pagina + 1 : null;
         
        if(pagina > totalPaginas){
            pagina = totalPaginas;
        }

        if(pagina < 1){
            pagina = 1;
        }

        const paginacao = new Paginacao(proxima, total, anterior, totalItems);

        const resposta: RespostaPaginada<AlertaUsuario> = {
            paginacao: paginacao,
            dados: alertas
        }

        return resposta;
    }
    
}
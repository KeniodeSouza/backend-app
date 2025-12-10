
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tb_perfis')
export class Perfil {

  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @CreateDateColumn({name: "data_criacao", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  dataCriacao: Date;

  @Column({
    nullable: false,
    length: 1000
  })
  nome: string;

  @Column({
    nullable: false,
    length: 1000
  })
  descricao: string;

}
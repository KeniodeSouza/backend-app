
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Perfil } from './perfil';
import { Auditoria } from '@bbts/teya-webservice-node-lib';

@Auditoria()
@Entity('tb_usuarios')
export class Usuario {

  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @CreateDateColumn({name: "data_criacao", type: "timestamp" })
  dataCriacao: Date;

  @Column({
    nullable: false,
    length: 100
  })
  nome: string;

  @Column({
    nullable: false,
    length: 100
  })
  email: string;

  @Column({
    nullable: false,
    length: 100
  })
  matricula: string;

  @Column({
    length: 20
  })
  telefone: string;

  @Column({
    length: 20
  })
  uor: string;
  
  @Column({
    nullable: false,
    default: true
  })
  ativo: boolean;

  @Column({
    name: 'dependencia_id'
  })
  idDependencia: number;

  @ManyToOne(() => Perfil, { eager: true })
  @JoinColumn({name: 'perfil_id', referencedColumnName: 'id'})
  perfil: Perfil;

}
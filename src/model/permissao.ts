
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Perfil } from './perfil';

@Entity('tb_perfis')
export class Permissao {

  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @Column({
    nullable: false,
    length: 1000
  })
  acao: string;
  
  @ManyToOne(() => Perfil, { eager: true })
  @JoinColumn({name: 'perfil_id', referencedColumnName: 'id'})
  perfil: Perfil;

}
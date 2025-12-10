
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { TipoAlertaEnum } from './enums/tipo-alerta.enum';

@Entity('tb_alerta_usuario')
export class AlertaUsuario {

  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @CreateDateColumn({name: "data_criacao", type: "timestamp" })
  dataCriacao: Date;

  @Column({
    nullable: false,
    length: 50
  })
  titulo: string;

  @Column({
    nullable: false,
    length: 1000
  })
  descricao: string;
  
  @Column({
    nullable: false,
    length: 4000
  })
  detalhes: string;

  @Column({
    type: 'enum',
    nullable: false,
    enum: TipoAlertaEnum,
    default: '',
  })
  tipo: TipoAlertaEnum;
  
  @Column()
  progresso: number;

  @Column()
  sucesso: boolean;

  @Column()
  lido: boolean;

  @Column({
    nullable: false,
    length: 100
  })
  matricula: string;

  @Column({
    name: 'usuario_id'
  })
  idUsuario: number;

}
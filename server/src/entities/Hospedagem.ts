import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from "typeorm"
import { Cliente } from "./Cliente"
import { Acomodacao } from "./Acomodacao"

export enum StatusHospedagem {
  ATIVA = 'ATIVA',
  FINALIZADA = 'FINALIZADA',
  CANCELADA = 'CANCELADA'
}

@Entity()
export class Hospedagem {
  @PrimaryGeneratedColumn()
  id!: number

  @ManyToOne(() => Cliente, (cliente) => cliente.hospedagens, { eager: true })
  cliente!: Cliente

  @ManyToOne(() => Acomodacao, { eager: true })
  acomodacao!: Acomodacao

  @Column({ type: 'date' })
  dataInicio!: string

  @Column()
  dias!: number

  @Column({ type: 'date', nullable: true })
  dataFim?: string

  @Column({ type: 'simple-enum', enum: StatusHospedagem, default: StatusHospedagem.ATIVA })
  status!: StatusHospedagem
}

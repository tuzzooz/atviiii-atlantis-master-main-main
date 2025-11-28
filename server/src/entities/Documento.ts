import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { Cliente } from "./Cliente"

export enum TipoDocumento {
  CPF = "CPF",
  RG = "RG",
  PASSAPORTE = "PASSAPORTE"
}

@Entity()
export class Documento {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  numero!: string

  @Column({ type: 'simple-enum', enum: TipoDocumento })
  tipo!: TipoDocumento

  @Column({ type: 'date' })
  dataExpedicao!: string

  @ManyToOne(() => Cliente, (cliente) => cliente.documentos, { onDelete: 'CASCADE' })
  cliente!: Cliente
}

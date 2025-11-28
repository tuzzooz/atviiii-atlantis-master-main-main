import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { Cliente } from "./Cliente"

@Entity()
export class Telefone {
  @PrimaryGeneratedColumn()
  id!: number

  @Column({ type: 'text', nullable: true })
  ddd?: string | null

  @Column()
  numero!: string

  @ManyToOne(() => Cliente, (cliente) => cliente.telefones, { onDelete: 'CASCADE' })
  cliente!: Cliente
}

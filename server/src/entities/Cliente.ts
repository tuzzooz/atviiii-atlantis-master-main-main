import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, JoinColumn, ManyToOne } from "typeorm"
import { Telefone } from "./Telefone"
import { Documento } from "./Documento"
import { Endereco } from "./Endereco"
import { Acomodacao } from "./Acomodacao"
import { Hospedagem } from "./Hospedagem"

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  nome!: string

  @Column({ nullable: true })
  nomeSocial!: string

  @Column({ type: 'date', nullable: true })
  dataNascimento?: string | null

  @Column({ type: 'datetime', default: () => "CURRENT_TIMESTAMP" })
  dataCadastro!: Date

  @OneToMany(() => Telefone, (telefone) => telefone.cliente, { cascade: true })
  telefones!: Telefone[]

  @OneToOne(() => Endereco, { cascade: true, eager: true })
  @JoinColumn()
  endereco!: Endereco

  @OneToMany(() => Documento, (documento) => documento.cliente, { cascade: true })
  documentos!: Documento[]

  @ManyToOne(() => Cliente, (cliente) => cliente.dependentes, { nullable: true })
  titular?: Cliente

  @OneToMany(() => Cliente, (cliente) => cliente.titular)
  dependentes!: Cliente[]

  @ManyToOne(() => Acomodacao, { nullable: true, eager: true })
  acomodacao?: Acomodacao

  @Column({ default: false })
  hospedado!: boolean

  @OneToMany(() => Hospedagem, (h) => h.cliente)
  hospedagens!: Hospedagem[]

  constructor() {
    this.dataCadastro = new Date()
  }
}

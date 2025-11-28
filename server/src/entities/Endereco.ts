import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Endereco {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  rua!: string

  @Column()
  bairro!: string

  @Column()
  cidade!: string

  @Column()
  estado!: string

  @Column()
  pais!: string

  @Column()
  codigoPostal!: string
}

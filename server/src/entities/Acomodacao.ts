import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Acomodacao {
  @PrimaryGeneratedColumn()
  id!: number

  @Column({ type: 'text' })
  nomeAcomodacao!: string

  @Column()
  camaSolteiro!: number

  @Column()
  camaCasal!: number

  @Column()
  suite!: number

  @Column()
  climatizacao!: boolean

  @Column()
  garagem!: number
}

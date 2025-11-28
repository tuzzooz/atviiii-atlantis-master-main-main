import "reflect-metadata"
import { DataSource } from "typeorm"
import { Cliente } from "./entities/Cliente"
import { Documento } from "./entities/Documento"
import { Endereco } from "./entities/Endereco"
import { Telefone } from "./entities/Telefone"
import { Acomodacao } from "./entities/Acomodacao"
import { Hospedagem } from "./entities/Hospedagem"

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "./database.sqlite",
  synchronize: true,
  logging: false,
  entities: [Cliente, Documento, Endereco, Telefone, Acomodacao, Hospedagem]
})

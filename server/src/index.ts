import express from "express"
import cors from "cors"
import { AppDataSource } from "./data-source"
import clientesRouter from "./routes/clientes"
import acomodacoesRouter from "./routes/acomodacoes"
import hospedagensRouter from "./routes/hospedagens"

const app = express()
app.use(cors())
app.use(express.json())

app.use('/clientes', clientesRouter)
app.use('/acomodacoes', acomodacoesRouter)
app.use('/hospedagens', hospedagensRouter)

const PORT = process.env.PORT || 3333

AppDataSource.initialize()
  .then(() => {
    console.log('Data source inicializado')
    app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`))
  })
  .catch((err) => {
    console.error('Erro iniciando data source', err)
  })

import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Hospedagem, StatusHospedagem } from "../entities/Hospedagem"
import { Cliente } from "../entities/Cliente"
import { Acomodacao } from "../entities/Acomodacao"

const router = Router()

router.get('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Hospedagem)
  const query: any = {}
  if (req.query.clienteId) query.cliente = { id: Number(req.query.clienteId) }
  const items = await repo.find()
  res.json(items)
})

router.post('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Hospedagem)
  const clienteRepo = AppDataSource.getRepository(Cliente)
  const acomRepo = AppDataSource.getRepository(Acomodacao)
  try {
    const { clienteId, acomodacaoId, dataInicio, dias } = req.body
    const cliente = await clienteRepo.findOne({ where: { id: Number(clienteId) } })
    const acomodacao = await acomRepo.findOne({ where: { id: Number(acomodacaoId) } })
    if (!cliente || !acomodacao) return res.status(400).json({ error: 'Cliente ou acomodacao inválidos' })

    const h = new Hospedagem()
    h.cliente = cliente
    h.acomodacao = acomodacao
    h.dataInicio = dataInicio
    h.dias = Number(dias)
    const dt = new Date(dataInicio)
    dt.setDate(dt.getDate() + Number(dias))
    h.dataFim = dt.toISOString().slice(0,10)
    h.status = StatusHospedagem.ATIVA

    const saved = await repo.save(h)

    // atualizar cliente
    cliente.acomodacao = acomodacao
    cliente.hospedado = true
    await clienteRepo.save(cliente)

    res.status(201).json(saved)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao criar hospedagem' })
  }
})

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Hospedagem)
  const clienteRepo = AppDataSource.getRepository(Cliente)
  const acomRepo = AppDataSource.getRepository(Acomodacao)
  try {
    const data = req.body
    const h = await repo.findOne({ where: { id }, relations: ['cliente','acomodacao'] })
    if (!h) return res.status(404).json({ error: 'hospedagem não encontrada' })

    // possible updates: dias, dataInicio, acomodacaoId, clienteId
    if (data.dias !== undefined) {
      h.dias = Number(data.dias)
      const dt = new Date(h.dataInicio)
      dt.setDate(dt.getDate() + Number(h.dias))
      h.dataFim = dt.toISOString().slice(0,10)
    }
    if (data.dataInicio) {
      h.dataInicio = data.dataInicio
    }

    if (data.acomodacaoId !== undefined) {
      const newA = await acomRepo.findOne({ where: { id: Number(data.acomodacaoId) } })
      if (!newA) return res.status(400).json({ error: 'Acomodacao inválida' })
      // update cliente association if needed
      if (h.cliente) {
        const cliente = await clienteRepo.findOne({ where: { id: h.cliente.id } })
        if (cliente && cliente.acomodacao && cliente.acomodacao.id === h.acomodacao.id) {
          cliente.acomodacao = newA
          await clienteRepo.save(cliente)
        }
      }
      h.acomodacao = newA
    }

    if (data.clienteId !== undefined) {
      const newC = await clienteRepo.findOne({ where: { id: Number(data.clienteId) } })
      if (!newC) return res.status(400).json({ error: 'Cliente inválido' })
      // update previous cliente hospedado flag
      if (h.cliente) {
        const prev = await clienteRepo.findOne({ where: { id: h.cliente.id } })
        if (prev) {
          prev.hospedado = false
          prev.acomodacao = undefined as any
          await clienteRepo.save(prev)
        }
      }
      h.cliente = newC
      // set new cliente hospedado
      h.cliente.hospedado = true
      h.cliente.acomodacao = h.acomodacao
      await clienteRepo.save(h.cliente)
    }

    await repo.save(h)
    res.json(h)
  } catch (err) {
    console.error('Erro PUT /hospedagens/:id', err)
    res.status(500).json({ error: 'Erro ao atualizar hospedagem', detail: String(err) })
  }
})

router.patch('/:id/checkout', async (req, res) => {
  const repo = AppDataSource.getRepository(Hospedagem)
  const clienteRepo = AppDataSource.getRepository(Cliente)
  try {
    const id = Number(req.params.id)
    const h = await repo.findOne({ where: { id } })
    if (!h) return res.status(404).json({ error: 'Hospedagem não encontrada' })

    h.status = StatusHospedagem.FINALIZADA
    h.dataFim = new Date().toISOString().slice(0,10)
    await repo.save(h)

    const cliente = await clienteRepo.findOne({ where: { id: h.cliente.id } })
    if (cliente) {
      cliente.hospedado = false
      cliente.acomodacao = undefined as any
      await clienteRepo.save(cliente)
    }

    res.json(h)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro no checkout' })
  }
})

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Hospedagem)
  const clienteRepo = AppDataSource.getRepository(Cliente)
  try {
    const h = await repo.findOne({ where: { id }, relations: ['cliente', 'acomodacao'] })
    if (!h) return res.status(404).json({ error: 'hospedagem não encontrada' })

    // delete hospedagem
    await repo.delete(id)

    // se o cliente estiver marcado como hospedado nessa acomodação, desassociar
    const cliente = await clienteRepo.findOne({ where: { id: h.cliente.id } })
    if (cliente && cliente.hospedado && cliente.acomodacao && cliente.acomodacao.id === h.acomodacao.id) {
      cliente.hospedado = false
      cliente.acomodacao = undefined as any
      await clienteRepo.save(cliente)
    }

    return res.json({ deleted: true })
  } catch (err) {
    console.error('Erro DELETE /hospedagens/:id', err)
    return res.status(500).json({ error: 'Erro ao deletar hospedagem', detail: String(err) })
  }
})

export default router

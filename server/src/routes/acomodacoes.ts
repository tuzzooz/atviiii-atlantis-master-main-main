import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Acomodacao } from "../entities/Acomodacao"
import { Hospedagem } from "../entities/Hospedagem"
import { Cliente } from "../entities/Cliente"

const router = Router()

router.get('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Acomodacao)
  const items = await repo.find()
  res.json(items)
})

router.post('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Acomodacao)
  try {
    const data = req.body
    const a = new Acomodacao()
    a.nomeAcomodacao = data.nomeAcomodacao
    a.camaSolteiro = data.camaSolteiro
    a.camaCasal = data.camaCasal
    a.suite = data.suite
    a.climatizacao = data.climatizacao
    a.garagem = data.garagem
    await repo.save(a)
    res.status(201).json(a)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erro ao salvar acomodacao' })
  }
})

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Acomodacao)
  try {
    const data = req.body
    const a = await repo.findOne({ where: { id } })
    if (!a) return res.status(404).json({ error: 'acomodacao não encontrada' })
    a.nomeAcomodacao = data.nomeAcomodacao ?? a.nomeAcomodacao
    a.camaSolteiro = data.camaSolteiro ?? a.camaSolteiro
    a.camaCasal = data.camaCasal ?? a.camaCasal
    a.suite = data.suite ?? a.suite
    a.climatizacao = data.climatizacao ?? a.climatizacao
    a.garagem = data.garagem ?? a.garagem
    await repo.save(a)
    res.json(a)
  } catch (err) {
    console.error('Erro PUT /acomodacoes/:id', err)
    res.status(500).json({ error: 'Erro ao atualizar acomodacao', detail: String(err) })
  }
})

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Acomodacao)
  const hospedRepo = AppDataSource.getRepository(Hospedagem)
  const clienteRepo = AppDataSource.getRepository(Cliente)
  try {
    // remover hospedagens que referenciam essa acomodacao
    await hospedRepo.createQueryBuilder().delete().where('acomodacaoId = :id', { id }).execute()
    // desassociar clientes que apontam para esta acomodacao
    const clients = await clienteRepo.find({ where: { acomodacao: { id } } as any })
    for (const c of clients) {
      c.acomodacao = undefined as any
      c.hospedado = false
      await clienteRepo.save(c)
    }
    const del = await repo.delete(id)
    if (del.affected && del.affected > 0) return res.json({ deleted: true })
    return res.status(404).json({ error: 'acomodacao não encontrada' })
  } catch (err) {
    console.error('Erro DELETE /acomodacoes/:id', err)
    return res.status(500).json({ error: 'Erro ao deletar acomodacao', detail: String(err) })
  }
})

export default router


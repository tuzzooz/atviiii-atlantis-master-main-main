import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Cliente } from "../entities/Cliente"
import { Endereco } from "../entities/Endereco"
import { Telefone } from "../entities/Telefone"
import { Documento, TipoDocumento } from "../entities/Documento"
import { Hospedagem } from "../entities/Hospedagem"

const router = Router()

router.get('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Cliente)
  const clientes = await repo.find({ relations: ['telefones', 'documentos', 'endereco', 'acomodacao', 'dependentes'] })
  res.json(clientes)
})

router.post('/', async (req, res) => {
  const repo = AppDataSource.getRepository(Cliente)
  try {
    const data = req.body
    const cliente = new Cliente()
    cliente.nome = data.nome
    cliente.nomeSocial = data.nomeSocial || ''
    cliente.dataNascimento = data.dataNascimento ?? null

    if (data.endereco) {
      const end = new Endereco()
      Object.assign(end, data.endereco)
      cliente.endereco = end
    }

    if (data.telefones) {
      cliente.telefones = data.telefones.map((t: any) => {
        const tel = new Telefone()
        tel.ddd = t.ddd ?? ''
        tel.numero = t.numero
        return tel
      })
    }

    if (data.documentos) {
      cliente.documentos = data.documentos.map((d: any) => {
        const doc = new Documento()
        doc.numero = d.numero
        doc.tipo = d.tipo as TipoDocumento
        doc.dataExpedicao = d.dataExpedicao
        return doc
      })
    }

    const saved = await repo.save(cliente)
    const found = await repo.findOne({ where: { id: saved.id }, relations: ['telefones', 'documentos', 'endereco', 'acomodacao', 'dependentes'] })
    res.status(201).json(found || saved)
  } catch (err) {
    console.error('Erro POST /clientes:', err)
    res.status(500).json({ error: 'Erro ao salvar cliente', detail: String(err) })
  }
})

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Cliente)
  try {
    const data = req.body
    const cliente = await repo.findOne({ where: { id }, relations: ['telefones', 'documentos', 'endereco', 'acomodacao'] })
    if (!cliente) return res.status(404).json({ error: 'cliente não encontrado' })

    cliente.nome = data.nome ?? cliente.nome
    cliente.nomeSocial = data.nomeSocial ?? cliente.nomeSocial
    cliente.dataNascimento = data.dataNascimento ?? cliente.dataNascimento

    if (data.endereco) {
      const end = cliente.endereco || new Endereco()
      Object.assign(end, data.endereco)
      cliente.endereco = end
    }

    if (Array.isArray(data.telefones)) {
      cliente.telefones = data.telefones.map((t: any) => {
        const tel = new Telefone()
        tel.ddd = t.ddd ?? ''
        tel.numero = t.numero
        return tel
      })
    }

    if (Array.isArray(data.documentos)) {
      cliente.documentos = data.documentos.map((d: any) => {
        const doc = new Documento()
        doc.numero = d.numero
        doc.tipo = d.tipo as TipoDocumento
        doc.dataExpedicao = d.dataExpedicao
        return doc
      })
    }

    await repo.save(cliente)
    const found = await repo.findOne({ where: { id }, relations: ['telefones', 'documentos', 'endereco', 'acomodacao', 'dependentes'] })
    res.json(found || cliente)
  } catch (err) {
    console.error('Erro PUT /clientes/:id', err)
    res.status(500).json({ error: 'Erro ao atualizar cliente', detail: String(err) })
  }
})

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (isNaN(id)) return res.status(400).json({ error: 'id inválido' })
  const repo = AppDataSource.getRepository(Cliente)
  const hospedRepo = AppDataSource.getRepository(Hospedagem)
  try {

    await hospedRepo.createQueryBuilder().delete().where('clienteId = :id', { id }).execute()
    const del = await repo.delete(id)
    if (del.affected && del.affected > 0) return res.json({ deleted: true })
    return res.status(404).json({ error: 'cliente não encontrado' })
  } catch (err) {
    console.error('Erro DELETE /clientes/:id', err)
    return res.status(500).json({ error: 'Erro ao deletar cliente', detail: String(err) })
  }
})

export default router

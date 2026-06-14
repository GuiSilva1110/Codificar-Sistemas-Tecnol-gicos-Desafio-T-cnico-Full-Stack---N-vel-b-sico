const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.listar = async (req, res) => {
  const chamados = await prisma.chamado.findMany({
    include: { responsavel: true }
  })
  res.json(chamados)
}

exports.criar = async (req, res) => {
  res.json({ ok: true })
}

exports.atualizar = async (req, res) => {
  res.json({ ok: true })
}
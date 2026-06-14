const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function getResponsavelAutomatico() {
  const responsaveis = await prisma.responsavel.findMany({
    include: {
      chamados: {
        where: {
          status: {
            in: ['aberto', 'em_andamento']
          }
        }
      }
    }
  })

  return responsaveis.sort((a, b) => a.chamados.length - b.chamados.length)[0]
}

module.exports = { getResponsavelAutomatico }
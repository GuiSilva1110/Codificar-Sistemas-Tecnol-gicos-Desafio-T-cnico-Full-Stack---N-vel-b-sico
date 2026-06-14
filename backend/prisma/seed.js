const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const resp = await prisma.responsavel.create({
    data: { nome: "Admin" }
  });

  await prisma.chamado.create({
    data: {
      titulo: "Chamado inicial",
      descricao: "Teste",
      prioridade: "Alta",
      status: "Aberto",
      responsavelId: resp.id
    }
  });
}

main().finally(() => prisma.$disconnect());
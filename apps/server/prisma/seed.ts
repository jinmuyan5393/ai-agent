import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.knowledgeDocument.deleteMany({
    where: {
      title: "Refund Rule",
      category: "rule",
    },
  });

  await prisma.knowledgeDocument.create({
    data: {
      title: "Refund Rule",
      category: "rule",
      content:
        "Refund requests must be escalated to a human agent before any promise or approval is sent to the customer.",
      metadata: {
        source: "seed",
      },
    },
  });
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

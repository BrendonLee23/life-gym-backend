import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const cTop = await prisma.category.upsert({
    where: { code: 'tops' },
    update: {},
    create: { name: 'Blusas', code: 'tops' }
  })
  const cBottom = await prisma.category.upsert({
    where: { code: 'bottoms' },
    update: {},
    create: { name: 'Shorts/Calças', code: 'bottoms' }
  })
  const cShoes = await prisma.category.upsert({
    where: { code: 'shoes' },
    update: {},
    create: { name: 'Calçados', code: 'shoes' }
  })

  const p = await prisma.product.create({
    data: {
      slug: 'camiseta-lifegym-basic',
      title: 'Camiseta LifeGym Basic',
      description: 'Camiseta confortável para treino.',
      priceCents: 7990,
      gender: 'UNISEX',
      categoryId: cTop.id,
      images: { create: [{ url: '/images/prod1-1.jpg' }] },
      variants: { create: [{ sku: 'LIFEGYM-TS-0001-S', size: 'S', stock: 20 }] }
    }
  })

  console.log({ pId: p.id })
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => process.exit())

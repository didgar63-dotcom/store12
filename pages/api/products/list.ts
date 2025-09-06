import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma, ensureSchema } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await ensureSchema();
  // Seed once if empty
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        { slug: 'luxe-ring', name: 'Luxe Diamond Ring', price: 1250000, currency: 'USD' },
        { slug: 'silk-scarf', name: 'Silk Scarf', price: 35000, currency: 'USD' },
        { slug: 'gold-watch', name: 'Gold Watch', price: 2750000, currency: 'USD' },
      ]
    });
  }
  const products = await prisma.product.findMany({ orderBy: { id: 'asc' } });
  res.status(200).json({ products });
}

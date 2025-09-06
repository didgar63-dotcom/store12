import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../../lib/session';
import { prisma, ensureSchema } from '../../../lib/db';
import type { SessionData } from '../_types';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const session = await getIronSession<SessionData>(req, res, sessionOptions);
  if (!session.user || session.user.role !== 'admin') return res.status(401).json({ error: 'Unauthorized' });

  await ensureSchema();

  let body: any = req.body;
  // If request is from form-urlencoded
  if (typeof body === 'string') {
    body = Object.fromEntries(new URLSearchParams(body));
  }
  const { name, slug, price, currency = 'USD' } = body || {};
  if (!name || !slug || !price) return res.status(400).json({ error: 'Missing fields' });

  const created = await prisma.product.create({
    data: { name, slug, price: Number(price), currency }
  });
  res.status(200).json({ ok: true, product: created });
}

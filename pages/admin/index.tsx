import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import type { SessionData } from '../../types/session';

type Props = { user: { email: string } }

export default function Admin({ user }: Props) {
  return (
    <main style={{padding: 24, fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Admin</h1>
      <p>Signed in as: <strong>{user.email}</strong></p>
      <ul>
        <li><Link href="/catalog">View Catalog</Link></li>
        <li><a href="/api/auth/logout">Sign out</a></li>
      </ul>
      <form method="post" action="/api/products/create" style={{display:'grid', gap: 8, maxWidth: 360}}>
        <input name="name" placeholder="Product name" required />
        <input name="slug" placeholder="slug-unique" required />
        <input name="price" type="number" placeholder="Price in cents" required />
        <button type="submit">Create product</button>
      </form>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const session = await getIronSession<SessionData>(req, res, sessionOptions);
  if (!session.user) {
    return {
      redirect: { destination: '/signin', permanent: false }
    };
  }
  return { props: { user: { email: session.user.email } } };
};

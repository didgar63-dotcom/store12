import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Catalog() {
  const { data } = useSWR('/api/products/list', fetcher, { suspense: false });

  return (
    <main style={{padding: 24, fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Catalog</h1>
      {!data ? <p>Loading...</p> : (
        <ul>
          {data.products.map((p: any) => (
            <li key={p.id}>
              <strong>{p.name}</strong> — {(p.price/100).toFixed(2)} {p.currency}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

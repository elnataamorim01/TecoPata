export default async function Resultados({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return <main className="mx-auto max-w-6xl px-4 py-16"><h1 className="font-titulo text-2xl font-bold">Busca por “{q}”</h1><p className="mt-4 rounded-2xl border border-pessego bg-white p-8 text-center">Ainda não há ofertas para mostrar: a comparação de preços está em construção. <a href="/" className="font-bold text-petroleo underline">Voltar ao início</a></p></main>;
}

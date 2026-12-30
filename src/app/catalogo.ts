// Lê o catálogo pela API REST do Supabase. A RLS esconde exemplos e inativos.
// Retorna [] se não houver configuração ou produtos, e null se a consulta falhar.
export async function destaques(): Promise<{ slug: string; name: string }[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !chave) return [];
  try {
    const r = await fetch(`${url}/rest/v1/products?select=slug,name&active=eq.true&is_example=eq.false&limit=6`, {
      headers: { apikey: chave }, cache: "no-store", signal: AbortSignal.timeout(3000),
    });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

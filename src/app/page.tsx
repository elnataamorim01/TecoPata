import Image from "next/image";
import Link from "next/link";
import { destaques } from "./catalogo";
import Busca from "./Busca";

const faixa = ["Comparação entre marketplaces", "Preços com data de conferência", "Compra direto na loja parceira"];
const categorias = ["Cachorro", "Gato", "Ração", "Areia e higiene", "Brinquedos", "Acessórios"];
const passos = ["Digite o produto", "Compare os preços", "Compre na loja parceira"];
const titulo = "font-titulo text-2xl font-bold";

// Renderiza a cada visita para o catálogo nunca ficar desatualizado
export const dynamic = "force-dynamic";

export default async function Home() {
  const produtos = await destaques();
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-end gap-4 px-4 pt-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="self-center pb-6">
          <p className="inline-block rounded-full bg-pessego px-3 py-1 text-xs font-extrabold text-petroleo">COMPARADOR DE PREÇOS PET</p>
          <h1 className="my-3 font-titulo text-4xl font-bold leading-[1.05] sm:text-6xl">O menor preço pro seu pet, <span className="text-laranja">sem farejar</span> loja por loja.</h1>
          <p className="mb-4 max-w-xl text-lg">Comparamos em segundos os preços de ração, areia, brinquedos e muito mais nas maiores lojas.</p>
          <Busca botao="Comparar preços" destaque />
        </div>
        {/* Proporção igual à da imagem: o Teco aparece inteiro; só as bordas se misturam ao creme */}
        <div className="relative aspect-[1440/864] w-full self-end [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <Image src="/teco.webp" alt="Teco, vira-lata caramelo de boné, olhando por uma lupa" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" />
        </div>
      </section>
      <ul className="grid border-y border-pessego py-3 text-center font-bold sm:grid-cols-3">{faixa.map((f) => <li key={f}>{f}</li>)}</ul>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        <section id="destaques">
          <h2 className={titulo}>Produtos em destaque do catálogo</h2>
          {produtos?.length ? (
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">{produtos.map((p) => <li key={p.slug} className="rounded-2xl border border-pessego bg-white p-6 font-bold">{p.name}</li>)}</ul>
          ) : (
            <p className="mt-3 rounded-2xl border border-pessego bg-white p-8 text-center">
              {produtos ? "O Teco ainda está montando o catálogo. Em breve os produtos aparecem aqui." : "Não conseguimos carregar o catálogo agora. Atualize a página em instantes."}
            </p>
          )}
        </section>
        <section>
          <h2 className={titulo}>Categorias</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-6">
            {categorias.map((c) => <Link key={c} href={`/busca?q=${encodeURIComponent(c)}`} className="rounded-xl bg-menta p-4 text-center font-bold">{c}</Link>)}
          </div>
        </section>
        <section>
          <h2 className={titulo}>Como funciona</h2>
          <ol className="mt-3 grid list-inside list-decimal gap-3 font-bold sm:grid-cols-3">{passos.map((p) => <li key={p}>{p}</li>)}</ol>
        </section>
      </div>
    </main>
  );
}

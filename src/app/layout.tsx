import "./globals.css";
import Link from "next/link";
import { Poppins, Nunito_Sans } from "next/font/google";
import Busca from "./Busca";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--poppins" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--nunito" });
export const metadata = { title: "TecoPata: comparador de preços pet", description: "O menor preço pro seu pet, sem farejar loja por loja." };
const animais = ["Cachorro", "Gato"];
const itens = ["Ração", "Petiscos", "Brinquedos", "Higiene", "Acessórios"];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${nunito.variable}`}>
      <body className="font-sans">
        <header className="shadow-sm">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-7 gap-y-2 px-4 py-2">
            <Link href="/"><img src="/logo.svg" alt="TecoPata" width={150} height={56} className="mix-blend-multiply" /></Link>
            <nav className="flex gap-5 font-titulo text-sm font-semibold">
              <Link href="/">Início</Link>
              {animais.map((animal) => (
                <details key={animal} name="menu" className="relative">
                  <summary className="cursor-pointer list-none hover:text-petroleo">{animal} ▾</summary>
                  {/* Links comuns: a página recarrega e o menu fecha sozinho */}
                  <ul className="absolute left-0 top-full z-20 mt-2 w-44 rounded-xl border border-pessego bg-white p-2 shadow-lg">
                    {itens.map((item) => <li key={item}><a className="block rounded-lg px-3 py-2 hover:bg-menta" href={`/busca?q=${encodeURIComponent(`${item} ${animal}`)}`}>{item}</a></li>)}
                  </ul>
                </details>
              ))}
              <Link href="/#destaques">Ofertas</Link>
            </nav>
            <div className="order-last w-full lg:order-none lg:w-auto lg:flex-1"><Busca botao="Buscar" /></div>
            <Link href="/lista" className="ml-auto font-bold text-petroleo">♡ Minha Lista</Link>
          </div>
        </header>
        {children}
        <footer className="bg-escuro px-4 py-6 text-center text-sm text-white">Ao comprar pelos nossos links, podemos receber uma comissão, sem custo adicional para você.</footer>
      </body>
    </html>
  );
}

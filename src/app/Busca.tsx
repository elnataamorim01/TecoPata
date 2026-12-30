// Formulário de busca: envia o termo para /busca (funciona sem JavaScript)
export default function Busca({ botao, destaque = false }: { botao: string; destaque?: boolean }) {
  return (
    <form action="/busca" role="search" className="flex rounded-full border border-pessego bg-white p-1">
      <input name="q" required maxLength={100} aria-label="Buscar produto" placeholder="Busque ração, areia, brinquedo..." className="min-w-0 flex-1 rounded-full px-4 py-2" />
      <button className={`rounded-full px-5 font-bold text-white ${destaque ? "bg-laranja" : "bg-petroleo"}`}>{botao}</button>
    </form>
  );
}

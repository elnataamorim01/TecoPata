"use client";
export default function Erro({ reset }: { reset: () => void }) {
  return <main className="px-4 py-16 text-center"><p>Algo falhou ao carregar esta página.</p><button onClick={reset} className="mt-4 rounded-full bg-petroleo px-5 py-2 font-bold text-white">Tentar de novo</button></main>;
}

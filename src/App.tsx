import { useState } from 'react';

const STACK = [
  'React 19',
  'Vite 8',
  'TypeScript',
  'Tailwind CSS v4',
  'Vitest + RTL',
  'Oxlint + Prettier',
];

function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="flex min-h-svh items-center justify-center bg-slate-950 p-6 text-slate-100">
      <section className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <header className="mb-6">
          <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">
            Configuración inicial
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">rama-web</h1>
          <p className="mt-2 text-sm text-slate-400">
            Proyecto base listo para desarrollar con tipado estricto, estilos utilitarios y tests
            automatizados.
          </p>
        </header>

        <ul className="mb-6 flex flex-wrap gap-2">
          {STACK.map((item) => (
            <li
              key={item}
              className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
            >
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setCount((current) => current + 1)}
          className="w-full cursor-pointer rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          Contador: {count}
        </button>
      </section>
    </main>
  );
}

export default App;

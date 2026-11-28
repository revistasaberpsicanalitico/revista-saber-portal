import Link from 'next/link'
import { Search, Home, BookOpen } from 'lucide-react'
import PublicShell from '@/components/PublicShell'

export default function NotFound() {
  return (
    <PublicShell>
      <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center space-y-6">
        <div className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold uppercase tracking-wider">
          Erro 404 • Página não encontrada
        </div>

        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900">
          O endereço acessado não foi localizado
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
          O artigo ou página que você tentou abrir pode ter mudado de endereço ou estar com algum caractere incorreto no link. Use a busca abaixo para encontrar o trabalho desejado no acervo.
        </p>

        <form action="/busca" method="GET" className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              name="q"
              placeholder="Buscar artigo ou autor..."
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Buscar
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Link
            href="/"
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition"
          >
            <Home className="w-4 h-4" /> Ir para o Início
          </Link>
          <Link
            href="/edicao-atual"
            className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition"
          >
            <BookOpen className="w-4 h-4 text-indigo-700" /> Ver Edição Atual
          </Link>
        </div>
      </div>
    </PublicShell>
  )
}

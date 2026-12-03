import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, Award, CheckCircle2, Clock } from 'lucide-react'
import PublicShell from '@/components/PublicShell'
import { JOURNAL_INFO } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: `Indexadores e Diretórios | ${JOURNAL_INFO.name}`,
  description:
    'Conheça as bases de dados, diretórios científicos e indexadores nacionais e internacionais que integram a Revista Saber Psicanalítico (ISSN 3086-8416).',
}

interface IndexerItem {
  name: string
  category: string
  status: 'indexed' | 'submitted' | 'upcoming'
  description: string
  url?: string
  badgeText: string
  logoUrl?: string
}

const INDEXERS_LIST: IndexerItem[] = [
  {
    name: 'Google Acadêmico (Google Scholar)',
    category: 'Buscador Acadêmico Global',
    status: 'indexed',
    description: 'Indexação automática de artigos, resumos e contagem de citações acadêmicas globais por meio de meta-tags estruturadas.',
    url: 'https://scholar.google.com',
    badgeText: 'Ativo / Indexado',
    logoUrl: 'googlescholar_logo.png',
  },
  {
    name: 'Sumários.org (Sumários de Revistas Brasileiras)',
    category: 'Indexador Nacional de Periódicos',
    status: 'indexed',
    description: 'Base bibliográfica brasileira mantida pela FUNPEC-RP que indexa e difunde ativamente o acervo de revistas científicas nacionais.',
    url: 'https://sumarios.org/revista/revista-saber-psicanalitico',
    badgeText: 'Ativo / Indexado',
   logoUrl: 'logo-sumarios.jfif',
  },
  {
    name: 'LivRe! (CNEN / CIN)',
    category: 'Portal de Periódicos de Livre Acesso',
    status: 'indexed',
    description: 'Portal mantido pelo Centro de Informações Nucleares (CIN/CNEN) que cataloga e facilita o acesso a periódicos científicos de livre acesso.',
    url: 'https://livre.cnen.gov.br/Inicial.asp',
    badgeText: 'Ativo / Indexado',
    logoUrl: 'logo-livre.png',
  },
  {
    name: 'BASE (Bielefeld Academic Search Engine)',
    category: 'Buscador Científico Europeu (Alemanha)',
    status: 'indexed',
    description: 'Um dos maiores motores de busca do mundo para literatura acadêmica em acesso aberto, mantido pela Universidade de Bielefeld via OAI-PMH.',
    url: 'https://www.base-search.net',
    badgeText: 'OAI-PMH Validado e Submetido',
    logoUrl: 'base_logo.png',
  },
  {
    name: 'Miguilim (Diretório das Revistas Científicas do IBICT)',
    category: 'Diretório Nacional Oficial',
    status: 'submitted',
    description: 'Diretório oficial do Ministério da Ciência e Tecnologia (IBICT) que unifica e cadastra os periódicos científicos brasileiros.',
    url: 'https://miguilim.ibict.br',
    badgeText: 'Em Análise / Solicitado',
  },
  {
    name: 'Diadorim (IBICT)',
    category: 'Diretório de Políticas Editoriais',
    status: 'submitted',
    description: 'Serviço do IBICT que dissemina as políticas editoriais das revistas brasileiras quanto ao acesso aberto e direito autoral.',
    url: 'https://diadorim.ibict.br',
    badgeText: 'Integrado ao Miguilim',
  },
  {
    name: 'Latindex (Diretório — IBICT / UNAM)',
    category: 'Sistema Regional de Informação (América Latina)',
    status: 'submitted',
    description: 'Rede regional de cooperação que cataloga revistas científicas da América Latina, Caribe, Espanha e Portugal.',
    url: 'https://www.latindex.org',
    badgeText: 'Ficha Enviada / Solicitado',
  },
  {
    name: 'Scilit',
    category: 'Agregador Científico Mundial',
    status: 'submitted',
    description: 'Base de dados científica suíça que agrega publicações acadêmicas em tempo real coletando de repositórios e OAI-PMH.',
    url: 'https://www.scilit.net',
    badgeText: 'Submetido',
  },
  {
    name: 'EZB (Elektronische Zeitschriftenbibliothek)',
    category: 'Biblioteca Eletrônica de Periódicos (Alemanha)',
    status: 'indexed',
    description: 'Rede alemã de bibliotecas universitárias que cataloga periódicos científicos de acesso aberto para universidades da Europa Central.',
    url: 'https://ezb.ur.de/detail.phtml?jour_id=658543&lang=en',
    badgeText: 'Ativo / Indexado',
    logoUrl: '/logo-ezb.png',
  },
  {
    name: 'OpenAlex',
    category: 'Base de Dados Científica Global Aberta',
    status: 'upcoming',
    description: 'Catálogo global de ciência aberta. Interface OAI-PMH auditada e aprovada pela equipe técnica do OpenAlex, com colheita automatizada prevista mediante expansão do histórico de fascículos ou integração de DOI.',
    url: 'https://openalex.org',
    badgeText: 'Feed OAI Validado (Aguardando Histórico)',
  },
  {
    name: 'Oasisbr (IBICT / LA Referencia)',
    category: 'Portal Nacional de Acesso Aberto',
    status: 'upcoming',
    description: 'Portal brasileiro de publicações científicas em acesso aberto do IBICT. Requisitos técnicos aprovados; integração prevista após conclusão do Miguilim e aprovação no DOAJ.',
    url: 'https://oasisbr.ibict.br',
    badgeText: 'Aguardando Miguilim + DOAJ',
  },
  {
    name: 'DOAJ (Directory of Open Access Journals)',
    category: 'Diretório Internacional de Acesso Aberto',
    status: 'upcoming',
    description: 'Diretório internacional de prestígio que indexa revistas de alta qualidade em acesso aberto. (Requisito: 1 ano completo de existência).',
    url: 'https://doaj.org',
    badgeText: 'Previsão: Após Dez/2026',
  },
]

export default function IndexadoresPage() {
  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
            Visibilidade Internacional • ISSN {JOURNAL_INFO.issn}
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold">Indexadores e Bases de Dados</h1>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            Conheça as redes, diretórios científicos, buscadores e repositórios acadêmicos nacionais e internacionais que integram ou estão em processo de captação da Revista Saber Psicanalítico.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-700" />
              Interoperabilidade OAI-PMH Ativa
            </h2>
            <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
              O portal da revista opera com protocolo padrão internacional <strong>OAI-PMH 2.0 (Dublin Core)</strong> em <code>https://revistasaberpsicanalitico.com.br/api/oai</code>, permitindo que diretórios científicos colham automaticamente nossos metadados sem intervenção manual.
            </p>
          </div>
          <Link
            href="/api/oai?verb=Identify"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            Ver Provedor OAI-PMH (XML) <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {INDEXERS_LIST.map((item) => {
            const isIndexed = item.status === 'indexed'
            const isSubmitted = item.status === 'submitted'

            return (
              <div
                key={item.name}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-200 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {item.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        isIndexed
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                          : isSubmitted
                            ? 'bg-amber-100 text-amber-900 border border-amber-200'
                            : 'bg-indigo-50 text-indigo-800 border border-indigo-100'
                      }`}
                    >
                      {isIndexed && <CheckCircle2 className="w-3 h-3 text-emerald-700" />}
                      {isSubmitted && <Clock className="w-3 h-3 text-amber-700" />}
                      {item.badgeText}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-serif font-bold text-slate-900">{item.name}</h3>
                    {item.logoUrl && (
                      <img
                        src={item.logoUrl}
                        alt={item.name}
                        className="h-8 w-auto object-contain flex-shrink-0"
                      />
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed text-justify">{item.description}</p>
                </div>

                {item.url && (
                  <div className="pt-3 border-t border-slate-100 flex justify-end">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
                    >
                      Acessar Diretório <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </PublicShell>
  )
}

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { legalPageFromPath, legalPath } from "../../scripts/legal.mjs"

export type Lang = "en" | "pt"

const STORAGE_KEY = "muche-lang"

export function detectLang(): Lang {
  if (typeof navigator === "undefined") return "en"
  const candidates = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]
  const hit = candidates.find(l => l?.toLowerCase().startsWith("pt"))
  return hit ? "pt" : "en"
}

/* ─── O idioma que o endereço impõe ──────────────────────────────────────────
   As páginas do blog (e as legais, mais abaixo) são pré-renderizadas em HTML,
   uma por idioma: `/blog/` e
   `/blog/<slug>/` saem em português, `/en/blog/` e `/en/blog/<slug>/` em
   inglês (a barra final é a forma que a Cloudflare serve — ver o
   `blog/navigate.ts`).
   Esse HTML chega ao browser já escrito — e se a deteção automática dissesse
   outra coisa (um visitante com português no browser a abrir um endereço
   `/en`), o React montava por cima com o outro idioma e o texto trocava
   debaixo dos olhos de quem já estava a ler. Também não seria o que o motor
   de busca indexou.

   Por isso, nestes endereços, é o caminho que manda — à frente do
   `localStorage` e do `navigator`. O resto do site não tem endereços por
   idioma, e aí a escolha continua a ser a de sempre. ─────────────────────── */
const CAMINHO_BLOG = /^\/(en\/)?blog(\/|$)/

/* As políticas de privacidade e de cookies seguem a mesma regra do blog: o
   idioma é o do endereço (`/privacidade/` e `/cookies/` em pt, `/en/privacy/`
   e `/en/cookies/` em en — ver `scripts/legal.mjs`). */
export function langFromPath(pathname: string): Lang | null {
  const m = CAMINHO_BLOG.exec(pathname)
  if (m) return m[1] ? "en" : "pt"
  return legalPageFromPath(pathname)?.lang ?? null
}

/* O mesmo endereço no outro idioma, para o seletor PT/EN poder acompanhar.
   Devolve `null` fora do blog, onde não há par de endereços a trocar.

   Sai sempre com barra final — é a forma que a Cloudflare Pages serve (ver o
   `navigate.ts`). Quem chegue pela forma sem barra, por um link antigo ou
   escrito à mão, sai daqui com a forma boa. */
export function blogPathIn(pathname: string, lang: Lang): string | null {
  const m = /^\/(?:en\/)?blog(\/.*)?$/.exec(pathname)
  if (!m) return null
  const resto = (m[1] ?? "").replace(/\/+$/, "")
  return `${lang === "en" ? "/en" : ""}/blog${resto}/`
}

/* O mesmo para as páginas legais: de `/privacidade/` para `/en/privacy/` e ao
   contrário. `null` se o endereço não for de nenhuma. */
export function legalPathIn(pathname: string, lang: Lang): string | null {
  const p = legalPageFromPath(pathname)
  return p ? legalPath(p.page, lang) : null
}

/* Tudo o que tem um par de endereços por idioma — o blog e as páginas legais.
   É o que o seletor PT/EN consulta. */
export function pagePathIn(pathname: string, lang: Lang): string | null {
  return blogPathIn(pathname, lang) ?? legalPathIn(pathname, lang)
}

function initialLang(): Lang {
  const doCaminho = typeof window !== "undefined" ? langFromPath(window.location.pathname) : null
  if (doCaminho) return doCaminho
  try {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
    if (saved === "en" || saved === "pt") return saved
  } catch {
    // localStorage unavailable — fall through to auto-detection
  }
  return detectLang()
}

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /* Impõe o idioma sem o gravar: a escolha é do endereço, não do visitante. */
  forceLang: (lang: Lang) => void
}

const LangContext = createContext<LangContextValue>({ lang: "en", setLang: () => {}, forceLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch {
      // ignore write failures (e.g. private browsing)
    }
  }
  /* O idioma é escolhido no cliente, por isso o <html lang> que vem no
     index.html fica desatualizado assim que alguém troca para inglês. Mantém-no
     a par do conteúdo que está realmente a ser mostrado.

     O <title> e a <meta description> já não são daqui: dependem da página e
     não só do idioma, e este efeito, que só conhece o idioma, repunha o título
     genérico do site por cima do que o HTML pré-renderizado trazia — ver
     `pageMeta.ts` e o `useDocumentMeta` do `App`. */
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, forceLang: setLangState }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext).lang
}

/* ─── Manter o idioma a par do endereço depois da montagem ───────────────────
   O `initialLang` resolve o primeiro render — é ele que evita ver o texto
   trocar numa página pré-renderizada. Mas o endereço muda mais do que uma vez:
   o botão Voltar do browser desfaz a navegação do seletor PT/EN e devolvia um
   `/en/blog` com texto português e ligações para `/blog`, que é exatamente o
   desencontro que os endereços por idioma existem para evitar.

   Daí este efeito, a correr dentro do router, onde o `pathname` é observável.
   Usa o `forceLang`: o idioma vem do endereço, não é uma escolha a gravar. */
export function useLangFromPath(pathname: string) {
  const { lang, forceLang } = useContext(LangContext)
  useEffect(() => {
    const doCaminho = langFromPath(pathname)
    if (doCaminho && doCaminho !== lang) forceLang(doCaminho)
  }, [pathname, lang, forceLang])
}

export function useLangControls() {
  return useContext(LangContext)
}

/* ─── UI copy — structural / chrome text ─────────────────────────────────── */
export const COPY = {
  en: {
    meta: {
      title: "Muche — The Creative Agency",
      description: "Creative agency in Portugal. Video, photography, branding, design, web and podcast — we turn challenges into thoughtful, effective creative work.",
    },
    nav: { work: "Work", services: "Services", team: "Team", blog: "Blog", game: "Game", hub: "Digital Hub", talk: "Let's Talk" },
    hero: {
      tagline: "The Creative Agency",
      tags: ["Video", "Photography", "Branding", "Design", "Web", "Podcast"],
    },
    manifesto: {
      heading: { line1: "Relaxing", small: ["as a"], big: "Spa" },
      lead: "We create ",
      leadItalic: "everything image related",
      sub: "always guided by the same principle:",
      quote: "Have you relax while we turn challenges into thoughtful, effective creative work.",
    },
    portfolio: {
      concept: "Concept", client: "Client", scroll: "Scroll",
      /* A pré-visualização do Teentac só carrega depois de o visitante a
         pedir: o texto tem de dizer, antes do clique, o que o clique faz. */
      teentac: {
        title: "Teentac — live preview",
        load: "Load live preview",
        note: "Opens Teentac's real website in here. Once it loads, teentac.pt can see your IP address and may set its own cookies.",
        more: "Find out more",
      },
      v4v: {
        title: "V4V — live preview",
        load: "Load live preview",
        note: "Opens V4V's real website in here. Once it loads, vision4value.com can see your IP address and may set its own cookies.",
        more: "Find out more",
      },
    },
    contact: {
      heading: ["let's", "Talk?"],
      email: "Email",
      contact: "Contact",
      social: "Social Media",
      privacy: "Privacy",
      cookies: "Cookies",
      terms: "Terms",
    },
    back: "Back",
    legal: { updated: "Last updated" },
    services: {
      scrollHint: "Scroll to explore",
    },
    team: { mobile: "Mobile:", email: "Email:", linkedin: "LinkedIn:", instagram: "Instagram:" },
    blog: {
      title: "Blog", all: "All", notFound: "Article not found", backToBlog: "Back to Blog",
      /* Só aparece quando a página mostra o corpo de outro idioma (o
         `bodyLang` do post). Hoje isso só acontece nas páginas pt, mas a
         condição é o empréstimo, não o idioma — por isso a frase existe nos
         dois. */
      bodyInEnglish: "The full text of this article is available in English only.",
    },
  },
  pt: {
    meta: {
      title: "Muche — Agência Criativa",
      description: "Agência criativa em Portugal. Vídeo, fotografia, branding, design, web e podcast — transformamos desafios em propostas criativas, cuidadas e eficazes.",
    },
    nav: { work: "Trabalho", services: "Serviços", team: "Equipa", blog: "Blog", game: "Jogo", hub: "Digital Hub", talk: "Fala Connosco" },
    hero: {
      tagline: "A Agência Criativa",
      tags: ["Vídeo", "Fotografia", "Branding", "Design", "Web", "Podcast"],
    },
    manifesto: {
      heading: { line1: "Relaxante", small: ["como", "um"], big: "Spa" },
      lead: "Criamos ",
      leadItalic: "tudo o que está ligado à imagem",
      sub: "sempre guiados pelo mesmo princípio:",
      quote: "Relaxar os nossos clientes enquanto transformamos os desafios em propostas criativas, cuidadas e eficazes.",
    },
    portfolio: {
      concept: "Conceito", client: "Cliente", scroll: "Scroll",
      teentac: {
        title: "Teentac — pré-visualização em direto",
        load: "Carregar pré-visualização",
        note: "Abre aqui dentro o site real do Teentac. Ao carregar, o teentac.pt fica a ver o teu endereço IP e pode guardar cookies próprios.",
        more: "Saber mais",
      },
      v4v: {
        title: "V4V — pré-visualização em direto",
        load: "Carregar pré-visualização",
        note: "Abre aqui dentro o site real da V4V. Ao carregar, o vision4value.com fica a ver o teu endereço IP e pode guardar cookies próprios.",
        more: "Saber mais",
      },
    },
    contact: {
      heading: ["vamos", "Falar?"],
      email: "Email",
      contact: "Contacto",
      social: "Redes Sociais",
      privacy: "Privacidade",
      cookies: "Cookies",
      terms: "Termos",
    },
    back: "Voltar",
    legal: { updated: "Última atualização" },
    services: {
      scrollHint: "Desliza para explorar",
    },
    team: { mobile: "Telemóvel:", email: "Email:", linkedin: "LinkedIn:", instagram: "Instagram:" },
    blog: {
      title: "Blog", all: "Todos", notFound: "Artigo não encontrado", backToBlog: "Voltar ao Blog",
      bodyInEnglish: "O texto completo deste artigo está disponível apenas em inglês.",
    },
  },
} as const

/* ─── Blog category labels — the underlying `category` value on each post
   stays in English as the canonical key used for filtering; only the
   on-screen label is translated. ──────────────────────────────────────── */
const CATEGORY_PT: Record<string, string> = {
  "Branding & Visual Identity": "Branding & Identidade Visual",
  "Graphic Design": "Design Gráfico",
  "Video Production": "Produção de Vídeo",
  "Web Design": "Web Design",
  "Photography & Events": "Fotografia & Eventos",
  "Podcasts": "Podcasts",
}

export function translateCategory(category: string, lang: Lang): string {
  return lang === "pt" ? CATEGORY_PT[category] ?? category : category
}

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

const MONTHS_PT = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
]

/* A data do artigo é `AAAA-MM-DD`; o leitor vê só o mês e o ano, como sempre
   viu: «julho de 2026» em português e «July 2026» em inglês. O dia serve para
   ordenar a lista, não para mostrar. Um texto que não seja uma data ISO passa
   como está — melhor mostrar o que lá está do que uma página sem data. */
export function translateDate(date: string, lang: Lang): string {
  const m = /^(\d{4})-(\d{2})-\d{2}$/.exec(date)
  const mes = m ? Number(m[2]) - 1 : -1
  if (!m || mes < 0 || mes > 11) return date
  return lang === "pt" ? `${MONTHS_PT[mes]} de ${m[1]}` : `${MONTHS_EN[mes]} ${m[1]}`
}

export function translateReadTime(readTime: string, lang: Lang): string {
  if (lang !== "pt") return readTime
  const n = readTime.match(/\d+/)?.[0]
  return n ? `${n} min de leitura` : readTime
}

/* A data completa das páginas legais: «14 de outubro de 2026» em português,
   «14 October 2026» em inglês (britânico: dia primeiro, sem vírgula). Um texto
   que não seja uma data ISO passa como está. */
export function translateFullDate(date: string, lang: Lang): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  const mes = m ? Number(m[2]) - 1 : -1
  if (!m || mes < 0 || mes > 11) return date
  const dia = Number(m[3])
  return lang === "pt" ? `${dia} de ${MONTHS_PT[mes]} de ${m[1]}` : `${dia} ${MONTHS_EN[mes]} ${m[1]}`
}

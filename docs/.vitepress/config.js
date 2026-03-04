// File system utilities:
// - existsSync: checks if a file/folder exists
// - readdirSync: lists directory contents
// - readFileSync: reads file contents as text
import { existsSync, readdirSync, readFileSync } from 'node:fs'

// Path utility to safely join file paths across OSes
import { join } from 'node:path'

// Imports an additional sidebar configuration
// used later for the "/boletec/" section
import boletecSidebar from './boletec-sidebar.js'

// Defines main navigation items for DataInfo docs
const docsDataInfoMenu = [
    { text: "Inicio", link: "/datainfo/" },
    { text: "EME4", link: "/datainfo/eme4/" },
    { text: "BRC", link: "/datainfo/brc/" },
    { text: "Totali", link: "/datainfo/totali/" },
    { text: "Previva", link: "/datainfo/previva/" },
    { text: "Service", link: "/datainfo/service/" },
    { text: "Gesti", link: "/datainfo/gesti/" },
    { text: "Acessar", link: "/acessar" }
]


const config = {
    title: "Documentação DataInfo",
    description: "",
    ignoreDeadLinks: true,
    vite: {
    },
    themeConfig: {
        sidebar: {
            "/datainfo/eme4/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Novidades",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Novidades",
                            "link": "/datainfo/eme4/novidades/"
                        }
                    ]
                },
                {
                    "text": "Modulos EME4",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "M\u00f3dulos EME4",
                            "link": "/datainfo/modulos/"
                        },
                        {
                            "text": "Compras",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Compras",
                                    "link": "/datainfo/modulos/compras/"
                                }
                            ]
                        },
                        {
                            "text": "Contratos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Contratos",
                                    "link": "/datainfo/modulos/contratos/"
                                }
                            ]
                        },
                        {
                            "text": "Elementos Fundamentais",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Elementos Fundamentais",
                                    "link": "/datainfo/modulos/elementos-fundamentais/"
                                }
                            ]
                        },
                        {
                            "text": "Eme4 Manufatura",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Manufatura",
                                    "link": "/datainfo/modulos/eme4-manufatura/"
                                }
                            ]
                        },
                        {
                            "text": "Eme4 Manufatura 2",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 - Manufatura",
                                    "link": "/datainfo/modulos/eme4-manufatura-2/"
                                }
                            ]
                        },
                        {
                            "text": "Estoque",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Estoque",
                                    "link": "/datainfo/modulos/estoque/"
                                }
                            ]
                        },
                        {
                            "text": "Extracao De Informacoes",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Extra\u00e7\u00e3o de Informa\u00e7\u00f5es",
                                    "link": "/datainfo/modulos/extracao-de-informacoes/"
                                }
                            ]
                        },
                        {
                            "text": "Financeiro",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Financeiro",
                                    "link": "/datainfo/modulos/financeiro/"
                                }
                            ]
                        },
                        {
                            "text": "Integracao Externa",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Integra\u00e7\u00e3o Externa",
                                    "link": "/datainfo/modulos/integracao-externa/"
                                }
                            ]
                        },
                        {
                            "text": "Nfe",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "NFe",
                                    "link": "/datainfo/modulos/nfe/"
                                }
                            ]
                        },
                        {
                            "text": "Orcamento",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Or\u00e7amento",
                                    "link": "/datainfo/modulos/orcamento/"
                                }
                            ]
                        },
                        {
                            "text": "Ordens Servicos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Ordens Servi\u00e7os",
                                    "link": "/datainfo/modulos/ordens-servicos/"
                                }
                            ]
                        },
                        {
                            "text": "Patrimonio",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Patrim\u00f4nio",
                                    "link": "/datainfo/modulos/patrimonio/"
                                }
                            ]
                        },
                        {
                            "text": "Processos Judiciais",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Processos Judiciais",
                                    "link": "/datainfo/modulos/processos-judiciais/"
                                }
                            ]
                        },
                        {
                            "text": "Qualidade",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Qualidade",
                                    "link": "/datainfo/modulos/qualidade/"
                                }
                            ]
                        },
                        {
                            "text": "Relatorios E Indicadores",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Relat\u00f3rios e Indicadores",
                                    "link": "/datainfo/modulos/relatorios-e-indicadores/"
                                }
                            ]
                        },
                        {
                            "text": "Remessas",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Remessas",
                                    "link": "/datainfo/modulos/remessas/"
                                }
                            ]
                        },
                        {
                            "text": "Seguranca",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Seguran\u00e7a",
                                    "link": "/datainfo/modulos/seguranca/"
                                }
                            ]
                        },
                        {
                            "text": "Veiculos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Ve\u00edculos",
                                    "link": "/datainfo/modulos/veiculos/"
                                }
                            ]
                        },
                        {
                            "text": "Vendas",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "EME4 Vendas",
                                    "link": "/datainfo/modulos/vendas/"
                                }
                            ]
                        }
                    ]
                },
                {
                    "text": "Inovacoes EME4",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Inova\u00e7\u00f5es EME4",
                            "link": "/datainfo/inovacoes-eme4/"
                        }
                    ]
                }
            ],
            "/datainfo/brc/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "BR Conselhos",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "BR Conselhos",
                            "link": "/datainfo/brc/br-conselhos/"
                        },
                        {
                            "text": "Cadastros",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "BRC Cadastros",
                                    "link": "/datainfo/brc/br-conselhos/cadastros/"
                                }
                            ]
                        },
                        {
                            "text": "Comissoes",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Comiss\u00f5es",
                                    "link": "/datainfo/brc/br-conselhos/comissoes/"
                                }
                            ]
                        },
                        {
                            "text": "Divida Ativa Juridico",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "D\u00edvida Ativa (Jur\u00eddico)",
                                    "link": "/datainfo/brc/br-conselhos/divida-ativa-juridico/"
                                }
                            ]
                        },
                        {
                            "text": "Financeiro Br Conselhos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Financeiro",
                                    "link": "/datainfo/brc/br-conselhos/financeiro-br-conselhos/"
                                }
                            ]
                        },
                        {
                            "text": "Fiscalizacao",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Fiscaliza\u00e7\u00e3o",
                                    "link": "/datainfo/brc/br-conselhos/fiscalizacao/"
                                }
                            ]
                        },
                        {
                            "text": "Ged",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "GED",
                                    "link": "/datainfo/brc/br-conselhos/ged/"
                                }
                            ]
                        },
                        {
                            "text": "Home",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Home",
                                    "link": "/datainfo/brc/br-conselhos/home/"
                                }
                            ]
                        },
                        {
                            "text": "Integracao Contabil",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Integra\u00e7\u00e3o Cont\u00e1bil",
                                    "link": "/datainfo/brc/br-conselhos/integracao-contabil/"
                                }
                            ]
                        },
                        {
                            "text": "Protocolo",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Protocolo",
                                    "link": "/datainfo/brc/br-conselhos/protocolo/"
                                }
                            ]
                        },
                        {
                            "text": "Secretaria",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Secretaria",
                                    "link": "/datainfo/brc/br-conselhos/secretaria/"
                                }
                            ]
                        },
                        {
                            "text": "Seguranca Br Conselhos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Seguran\u00e7a",
                                    "link": "/datainfo/brc/br-conselhos/seguranca-br-conselhos/"
                                }
                            ]
                        },
                        {
                            "text": "Servicos Online",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Servi\u00e7os Online",
                                    "link": "/datainfo/brc/br-conselhos/servicos-online/"
                                }
                            ]
                        },
                        {
                            "text": "Ted",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "TED",
                                    "link": "/datainfo/brc/br-conselhos/ted/"
                                }
                            ]
                        }
                    ]
                },
                {
                    "text": "BR Eleicoes",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "BR Elei\u00e7\u00f5es - Release Notes",
                            "link": "/datainfo/brc/release-notes/br-eleicoes-release-notes/"
                        }
                    ]
                },
                {
                    "text": "Release Notes",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Release Notes",
                            "link": "/datainfo/brc/release-notes/"
                        },
                        {
                            "text": "Br Conselhos Release Notes",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "BR Conselhos - Release Notes",
                                    "link": "/datainfo/brc/release-notes/br-conselhos-release-notes/"
                                }
                            ]
                        },
                        {
                            "text": "Br Eleicoes Release Notes",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "BR Elei\u00e7\u00f5es - Release Notes",
                                    "link": "/datainfo/brc/release-notes/br-eleicoes-release-notes/"
                                }
                            ]
                        },
                        {
                            "text": "Versao 03",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Vers\u00e3o 03",
                                    "link": "/datainfo/brc/release-notes/versao-03/"
                                }
                            ]
                        }
                    ]
                }
            ],
            "/datainfo/totali/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Calendario de Versoes",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Calend\u00e1rio de Vers\u00f5es",
                            "link": "/datainfo/totali/calendario-de-versoes-totali/"
                        }
                    ]
                },
                {
                    "text": "Pre-Requisitos",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Pr\u00e9-Requisitos",
                            "link": "/datainfo/totali/pre-requisitos-totali/"
                        }
                    ]
                },
                {
                    "text": "Download Versoes",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Download Vers\u00f5es",
                            "link": "/datainfo/totali/download-versoes/"
                        },
                        {
                            "text": "Download Totali Bi",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Totali BI",
                                    "link": "/datainfo/totali/download-versoes/download-totali-bi/"
                                }
                            ]
                        },
                        {
                            "text": "Download Totali Checkout Paf Ecf",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Totali Checkout PAF-ECF",
                                    "link": "/datainfo/totali/download-versoes/download-totali-checkout-paf-ecf/"
                                }
                            ]
                        },
                        {
                            "text": "Download Totali Checkoutnf",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Totali CheckoutNF",
                                    "link": "/datainfo/totali/download-versoes/download-totali-checkoutnf/"
                                }
                            ]
                        },
                        {
                            "text": "Download Totali Commerce",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Totali Commerce",
                                    "link": "/datainfo/totali/download-versoes/download-totali-commerce/"
                                }
                            ]
                        },
                        {
                            "text": "Download Totali Pos",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "Totali PoS",
                                    "link": "/datainfo/totali/download-versoes/download-totali-pos/"
                                }
                            ]
                        }
                    ]
                },
                {
                    "text": "Documentacao",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Documenta\u00e7\u00e3o",
                            "link": "/datainfo/totali/documentacao/"
                        },
                        {
                            "text": "E Commerce",
                            "collapsed": true,
                            "items": [
                                {
                                    "text": "E-Commerce",
                                    "link": "/datainfo/totali/documentacao/e-commerce/"
                                }
                            ]
                        }
                    ]
                }
            ],
            "/datainfo/previva/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                }
            ],
            "/datainfo/service/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Service",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Service",
                            "link": "/datainfo/service/"
                        }
                    ]
                }
            ],
            "/datainfo/gesti/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Gesti",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Gesti",
                            "link": "/datainfo/gesti/"
                        }
                    ]
                }
            ],
            "/datainfo/gesti-mobile/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Gesti",
                    "collapsed": true,
                    "items": [
                        {
                            "text": "Gesti",
                            "link": "/datainfo/gesti/"
                        }
                    ]
                }
            ],
            "/acessar": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Acessar",
                    "link": "/acessar"
                }
            ],
            "/datainfo/": docsDataInfoMenu,
            "/boletec/": [
                {
                    "text": "Inicio",
                    "link": "/datainfo"
                },
                {
                    "text": "Docs DataInfo",
                    "link": "/datainfo/"
                },
                ...boletecSidebar
            ],
            "/": [
                {
                    "text": "Docs DataInfo",
                    "link": "/datainfo/"
                },
                {
                    "text": "Boletec",
                    "link": "/boletec/"
                }
            ]
        },
        search: {
            provider: 'local',
            options: {
                locales: {
                    root: {
                        translations: {
                            button: {
                                buttonText: 'Procurar documentos',
                                buttonAriaLabel: 'Procurar documentos'
                            },
                            modal: {
                                noResultsText: 'Não foram encontrados resultados para:',
                                resetButtonTitle: 'Reiniciar pesquisa',
                                footer: {
                                    selectText: 'para selecionar',
                                    navigateText: 'para navegar',
                                    closeText: 'para fechar'
                                }
                            }
                        }
                    }
                }
            }
        },
        outline: {
            level: [2, 3],
            label: 'Nesta pagina'
        },
        docFooter: {
            prev: 'Pagina anterior',
            next: 'Proxima pagina'
        }
    }
}

// Absolute path to /docs directory
const DOCS_ROOT = join(process.cwd(), "docs")
// Routes allowed for automatic sidebar generation
const SUPPORTED_DOCS_SECTIONS = ["/datainfo/"]

/**
 * Removes query strings, hashes, and trailing slashes
 * so links can be compared reliably.
 */
function normalizeLink(link) {
    if (typeof link !== "string" || !link) {
        return ""
    }
    // remove #anchors and ?queries
    const clean = link.split("#", 1)[0].split("?", 1)[0]
    // remove trailing slash (except root)
    if (clean.length > 1 && clean.endsWith("/")) {
        return clean.slice(0, -1)
    }
    return clean
}


/**
 * Converts file slug to readable title.
 * Example: "relatorios-e-indicadores" → "Relatorios E Indicadores"
 */
function prettifySlug(stem) {
    return stem
        .replace(/[-_]+/g, " ")  // replace dashes/underscores with spaces
        .replace(/\b\w/g, (char) => char.toUpperCase()) // capitalize words
}

/**
 * Reads Markdown frontmatter and extracts title.
 * Falls back to filename if missing.
 */
function readFrontmatterTitle(filePath, fallback) {
    try {
        const raw = readFileSync(filePath, "utf8")
        const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
        if (!fm) {
            return fallback
        }
        const title = fm[1].match(/^title:\s*(.+)$/m)
        if (!title) {
            return fallback
        }
        return title[1].trim().replace(/^['"]|['"]$/g, "") || fallback
    } catch {
        return fallback
    }
}

/**
 * Converts a route (URL) into a directory path inside /docs.
 */
function routeToDir(route) {
    if (typeof route !== "string" || !route.startsWith("/")) {
        return null
    }
    const clean = normalizeLink(route)
    if (!SUPPORTED_DOCS_SECTIONS.some((prefix) => clean.startsWith(normalizeLink(prefix)))) {
        return null
    }
    const rel = clean.replace(/^\/+/, "")
    return join(DOCS_ROOT, rel)
}

/**
 * Recursively collects links from sidebar items.
 * Used to avoid duplicates.
 */
function collectLinks(items, bucket) {
    for (const item of items || []) {
        if (item?.link) {
            bucket.add(normalizeLink(item.link))
        }
        if (Array.isArray(item?.items)) {
            collectLinks(item.items, bucket)
        }
    }
}

/**
 * Checks whether a sidebar already contains a link.
 */
function hasLink(items, targetLink) {
    const target = normalizeLink(targetLink)
    let found = false
    const walk = (list) => {
        for (const item of list || []) {
            if (normalizeLink(item?.link) === target) {
                found = true
                return
            }
            if (Array.isArray(item?.items)) {
                walk(item.items)
                if (found) {
                    return
                }
            }
        }
    }
    walk(items)
    return found
}

/**
 * Reads .md files in a folder and creates sidebar items.
 * Skips index.md and existing links.
 */
function leafItemsForRoute(route, existingLinks) {
    const absDir = routeToDir(route)
    if (!absDir || !existsSync(absDir)) {
        return []
    }

    const base = normalizeLink(route)
    const files = readdirSync(absDir, { withFileTypes: true })
        .filter(
            (entry) =>
                entry.isFile() &&
                entry.name.endsWith(".md") &&
                entry.name !== "index.md" &&
                !entry.name.includes("?")
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))

    const items = []
    for (const entry of files) {
        const stem = entry.name.slice(0, -3)
        const link = `${base}/${stem}`
        if (existingLinks.has(normalizeLink(link))) {
            continue
        }
        items.push({
            text: readFrontmatterTitle(join(absDir, entry.name), prettifySlug(stem)),
            link
        })
    }
    return items
}

function buildAutoGroupForRoute(route) {
    const absDir = routeToDir(route)
    if (!absDir || !existsSync(absDir)) {
        return null
    }

    const base = normalizeLink(route)
    const entries = readdirSync(absDir, { withFileTypes: true })
        .filter((entry) => !entry.name.startsWith(".") && entry.name !== "feed" && entry.name !== "page")
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))

    const items = []
    const indexPath = join(absDir, "index.md")
    if (existsSync(indexPath)) {
        items.push({
            text: readFrontmatterTitle(indexPath, labelForSection(route)),
            link: `${base}/`
        })
    }

    for (const entry of entries) {
        if (entry.isFile() && entry.name.endsWith(".md") && entry.name !== "index.md" && !entry.name.includes("?")) {
            const stem = entry.name.slice(0, -3)
            items.push({
                text: readFrontmatterTitle(join(absDir, entry.name), prettifySlug(stem)),
                link: `${base}/${stem}`
            })
        }
    }

    for (const entry of entries) {
        if (!entry.isDirectory()) {
            continue
        }
        const childRoute = `${base}/${entry.name}/`
        const childGroup = buildAutoGroupForRoute(childRoute)
        if (childGroup) {
            items.push(childGroup)
        }
    }

    if (!items.length) {
        return null
    }

    return {
        text: labelForSection(route),
        collapsed: true,
        items
    }
}

function detectGroupBaseRoute(group) {
    if (
        typeof group?.link === "string" &&
        SUPPORTED_DOCS_SECTIONS.some((prefix) => group.link.startsWith(prefix)) &&
        group.link.endsWith("/")
    ) {
        return group.link
    }
    if (!Array.isArray(group?.items)) {
        return null
    }
    for (const child of group.items) {
        if (
            typeof child?.link === "string" &&
            SUPPORTED_DOCS_SECTIONS.some((prefix) => child.link.startsWith(prefix)) &&
            child.link.endsWith("/")
        ) {
            return child.link
        }
    }
    return null
}

function hydrateSidebarGroup(group) {
    if (!group || !Array.isArray(group.items)) {
        return
    }

    for (const child of group.items) {
        hydrateSidebarGroup(child)
    }

    const baseRoute = detectGroupBaseRoute(group)
    if (!baseRoute) {
        return
    }

    const existingLinks = new Set()
    collectLinks(group.items, existingLinks)
    const leaves = leafItemsForRoute(baseRoute, existingLinks)
    if (leaves.length) {
        group.items.push(...leaves)
    }

    const absDir = routeToDir(baseRoute)
    if (!absDir || !existsSync(absDir)) {
        return
    }

    const entries = readdirSync(absDir, { withFileTypes: true })
        .filter(
            (entry) => entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "feed" && entry.name !== "page"
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))

    for (const entry of entries) {
        const childRoute = `${normalizeLink(baseRoute)}/${entry.name}/`
        if (existingLinks.has(normalizeLink(childRoute))) {
            continue
        }
        const autoGroup = buildAutoGroupForRoute(childRoute)
        if (autoGroup) {
            group.items.push(autoGroup)
        }
    }
}

function hydrateSidebarSection(sectionKey) {
    const section = config.themeConfig.sidebar[sectionKey]
    if (!Array.isArray(section)) {
        return
    }
    for (const item of section) {
        hydrateSidebarGroup(item)
    }
}

function labelForSection(sectionKey) {
    const parts = normalizeLink(sectionKey).split("/").filter(Boolean)
    const last = parts[parts.length - 1] || "Documentação"
    if (last.toLowerCase() === "eme4") return "EME4"
    if (last.toLowerCase() === "brc") return "BRC"
    return prettifySlug(last)
}

function ensureSectionRootGroup(sectionKey) {
    const section = config.themeConfig.sidebar[sectionKey]
    if (!Array.isArray(section)) {
        return
    }

    if (hasLink(section, sectionKey)) {
        return
    }

    const existingLinks = new Set()
    collectLinks(section, existingLinks)
    const rootLeaves = leafItemsForRoute(sectionKey, existingLinks)
    if (!rootLeaves.length) {
        return
    }

    const group = {
        text: labelForSection(sectionKey),
        collapsed: true,
        items: [{ text: labelForSection(sectionKey), link: sectionKey }, ...rootLeaves]
    }
    hydrateSidebarGroup(group)

    const first = section[0]
    if (first && normalizeLink(first.link) === "/datainfo") {
        section.splice(1, 0, group)
    } else {
        section.unshift(group)
    }
}

hydrateSidebarSection("/datainfo/eme4/")
hydrateSidebarSection("/datainfo/brc/")
hydrateSidebarSection("/datainfo/totali/")
hydrateSidebarSection("/datainfo/service/")
hydrateSidebarSection("/datainfo/gesti/")
hydrateSidebarSection("/datainfo/gesti-mobile/")
ensureSectionRootGroup("/datainfo/brc/")
ensureSectionRootGroup("/datainfo/totali/")
ensureSectionRootGroup("/datainfo/service/")
ensureSectionRootGroup("/datainfo/gesti/")
ensureSectionRootGroup("/datainfo/gesti-mobile/")

// Keep EME4 sidebar context when navigating to sibling roots used by EME4.
const eme4Sidebar = config.themeConfig.sidebar["/datainfo/eme4/"]
config.themeConfig.sidebar["/datainfo/modulos/"] = eme4Sidebar
config.themeConfig.sidebar["/datainfo/inovacoes-eme4/"] = eme4Sidebar

export default config

// French, translated from messages/en.ts. The comments say where a message appears and what its placeholders are;
// they need no translating. French plurals: one (0 and 1), many (round millions: "1 000 000 de listes"), other.
import { p } from '../format.js';
import type { Messages } from './en.js';

export const fr: Messages = {
  site: {
    /** The browser tab's title on most pages: the page's title, then the site's name. */
    title: '{title} · {site}',
    /** The first link on every page, for keyboards and screen readers; it jumps past the header. */
    skip: 'Aller au contenu',
    /** The footer of every page. <1> links to the About page's section on leaving a list out. */
    footer: '{site} indexe des noms, des sections et des liens. Les descriptions appartiennent aux listes et ne sont pas copiées ici. Vous maintenez une liste et souhaitez qu’elle soit retirée ? <1>Ouvrez une issue</1>.',
    aubergine: '<1>Aubergine</1> : un outil de productivité IA pour les ingénieurs logiciels, par les créateurs de {site}.',
    /** The label of the breadcrumb trail (for screen readers). */
    breadcrumb: 'Fil d’Ariane',
  },
  nav: {
    lists: 'Listes',
    items: 'Éléments',
    about: 'À propos',
    /** The search box in the header: its label, and the hint inside it ("/" is the key that opens quick search). */
    search: 'Rechercher',
    searchHint: 'Rechercher  ( / )',
  },
  quick: {
    /** The quick-search dialog, opened with Ctrl-K or "/". */
    label: 'Recherche rapide',
    placeholder: 'Rechercher des listes, des éléments et des tags',
    /** The label of the list of results inside the dialog (for screen readers). */
    results: 'Résultats',
    help: '↑ ↓ pour se déplacer, Entrée pour ouvrir, Échap pour fermer',
    /** Group headings inside the dialog's results. */
    lists: 'Listes',
    items: 'Éléments',
    tags: 'Tags',
  },
  lang: {
    /** The label of the list of languages in the footer (for screen readers). */
    switcher: 'Langue',
    /**
     * A bar shown when the visitor's browser prefers this language over the page's. Written in this file's own
     * language, because it is shown to someone who reads it.
     */
    suggest: 'Lire cette page en français',
    /** The label of the bar's close button (for screen readers), also in this file's own language. */
    close: 'Fermer',
  },
  share: {
    /** The share row on a list, an item, an owner, the home page and a language or topic of /items: its label. */
    label: 'Partager',
    /** A share link's name (for screen readers and as its tooltip). {service} is X, Bluesky, LinkedIn, Reddit or Hacker News. */
    on: 'Partager sur {service}',
    /** The email link's name. */
    email: 'Partager par e-mail',
    /** A button that copies the page's address; then, for a moment, what it says it did. */
    copy: 'Copier le lien',
    copied: 'Copié',
    /** A button that opens the phone's own share sheet. */
    native: 'Partager…',
  },
  count: {
    lists: p({ one: '{n} liste', many: '{n} de listes', other: '{n} listes' }),
    items: p({ one: '{n} élément', many: '{n} d’éléments', other: '{n} éléments' }),
    listings: p({ one: '{n} mention', many: '{n} de mentions', other: '{n} mentions' }),
    sections: p({ one: '{n} section', many: '{n} de sections', other: '{n} sections' }),
    links: p({ one: '{n} lien', many: '{n} de liens', other: '{n} liens' }),
    stars: p({ one: '{n} étoile', many: '{n} d’étoiles', other: '{n} étoiles' }),
    projects: p({ one: '{n} projet', many: '{n} de projets', other: '{n} projets' }),
    otherLists: p({ one: '{n} autre liste', many: '{n} d’autres listes', other: '{n} autres listes' }),
    /** "{items} in {sections}": e.g. "12 items in 4 sections"; both values are the plurals above. */
    itemsInSections: '{items} dans {sections}',
    /** A list's reason for being read only in part: e.g. "5 items from 81 links"; both values are plurals above. */
    itemsFromLinks: '{items} sur {links}',
    /** "N of M" in a list page's filter: how many entries are shown of all. */
    shownOf: '{n} sur {m}',
    /** On a phone, how many lists name an item, in a row's second line. */
    inLists: p({ one: 'dans {n} liste', many: 'dans {n} de listes', other: 'dans {n} listes' }),
  },
  /** One-word labels of an item's kind, shown beside "Kind" and in the facet rail. */
  kind: {
    repo: 'dépôt',
    package: 'paquet',
    video: 'vidéo',
    paper: 'publication',
    article: 'article',
    site: 'site',
  },
  /** A repository's state. Shown as a short word beside its name, and in the facet rail. */
  status: {
    active: 'actif',
    quiet: 'inactif',
    archived: 'archivé',
    gone: 'disparu',
  },
  /** A list's state, in the facet rail of /lists: read in full, in part, not read, gone from GitHub. */
  listStatus: {
    ok: 'lue en entier',
    partial: 'lue en partie',
    unparsed: 'pas encore lue',
    gone: 'disparue',
  },
  /** The ways of ordering a listing page, after "sort by". */
  sort: {
    relevance: 'pertinence',
    lists: 'listes',
    stars: 'étoiles',
    items: 'éléments',
    updated: 'mise à jour',
    name: 'nom',
  },
  yes: 'oui',
  no: 'non',
  common: {
    search: 'Rechercher',
    filter: 'Filtrer',
    searchListsAndItems: 'Rechercher des listes et des éléments',
    nothingHere: 'Rien ici.',
    previous: '← Précédent',
    next: 'Suivant →',
    /** After the removable filter chips: takes them all away. */
    clearAll: 'Tout effacer',
    /** "12 lists · sort by stars · items · updated · name"; {sorts} are the sort words, the current one in bold. */
    sortBy: '{count} · trier par {sorts}',
    /** Shown past the last page a listing will show. */
    pagingStops: 'La pagination s’arrête à la page {n}. Affinez les filtres pour en voir plus.',
    /** The removable chip for a search: “{q}” is what was searched for. */
    searchChip: '« {q} »',
    /** Between names in a short list, as in "Widgets, Gadgets, Tools" (Chinese and Japanese: '、'). */
    separator: ', ',
    /** Between the pager's two buttons: where the reader is. */
    pageOf: 'Page {page} sur {pages}',
    /** Between the parts of an entry's line of facts, as in "gin-gonic · Go · ★ 89,600". */
    dot: ' · ',
    /** A filter that is on, as a removable chip: {facet} is the facet's title ("Language"), {value} what is chosen ("Go"). */
    filterChip: '{facet} : {value}',
  },
  /** The parts of an entry's line of facts that need words: its stars, and the year of its last push. */
  entry: {
    stars: '★ {n}',
    updated: 'mis à jour en {year}',
  },
  facts: {
    stars: 'Étoiles',
    lastPush: 'Dernier push',
    language: 'Langage',
    licence: 'Licence',
    entries: 'Entrées',
    namedBy: 'Cité par',
    state: 'État',
    fork: 'Fork',
    kind: 'Type',
    host: 'Hôte',
    renamedFrom: 'Ancien nom',
    /** An item's GitHub owner, a link to their page. */
    owner: 'Propriétaire',
    /** A list's plain Markdown copy, a link to /lists/{owner}/{repo}.md. The format's name. */
    markdown: 'Markdown',
  },
  home: {
    /** The page's heading: what the site is for, in plain words. */
    h1: 'Trouvez les meilleurs outils et ressources gratuits sur n’importe quel sujet',
    /** A heading over the categories with the most lists, as links. */
    popularTopics: 'Sujets populaires',
    /** Before a few names offered as searches, under the home page's search box. */
    tryThese: 'Essayez',
    mostNamed: 'Cités par le plus de listes',
    /** The line of the most common languages under the counts, and the link after them to every project. */
    browseByLanguage: 'Parcourir par langage',
    allProjects: 'Tous les projets',
    /** A heading over the lists with the most stars, as cards; then a link to every list. */
    startHere: 'Commencer ici',
    allLists: p({ one: '{n} liste', many: 'Les {n} de listes', other: 'Les {n} listes' }),
    /** A heading over every list, category by category. */
    byCategory: 'Toutes les listes par catégorie',
    /** Under the items named by the most lists: a link to all of those named by two or more. */
    namedByTwo: 'Tous les projets cités par 2 listes ou plus',
  },
  lists: {
    h1: 'Listes',
    filterLists: 'Filtrer les listes',
    category: 'Catégorie',
    licence: 'Licence',
    status: 'État',
  },
  list: {
    contents: 'Sommaire',
    filterThisList: 'Filtrer cette liste',
    /** The label of the "#" link beside a section heading (for screen readers). */
    sectionLink: 'Lien vers cette section',
    readOriginal: 'Lire l’original sur GitHub',
    suggestChange: 'Proposer une modification',
    /** For a list whose entries could not be read; {reason} is why, e.g. "the readme is in reStructuredText". */
    unparsed: 'Nous n’avons pas encore pu lire les entrées de cette liste ({reason}).',
    noReason: 'aucune raison indiquée',
    /**
     * Under a list's entries. <1> is the list's name (bold), {owner} a GitHub login, <2> the link to the
     * repository, whose text is {repo} (github.com/owner/repo).
     */
    attribution: 'Cette page est un index de <1>{name}</1>, une liste maintenue par {owner} et ses contributeurs sur <2>{repo}</2>. La sélection et l’ordre sont les leurs ; le résumé ci-dessus est le nôtre.',
    /** Follows the attribution; {oid} is a commit's short hash, {date} the day it was read. */
    readAt: 'Lue au commit {oid} le {date}.',
    /** Follows the attribution; {license} is a licence's name, e.g. "MIT". */
    licence: 'Licence : {license}.',
    /** A heading after a list's entries: other lists of the same category. */
    moreIn: 'Plus dans {category}',
    /** In a list's head, before the names of the lists most like it. */
    seeAlso: 'Voir aussi',
    /** A heading after a list's entries over the lists most like it, each with how many projects both name. */
    related: 'Listes apparentées',
    inCommon: p({ one: '{n} projet en commun', many: '{n} de projets en commun', other: '{n} projets en commun' }),
    /** A heading at the foot of a list page, over its facts, where it comes from and the share row. */
    aboutTitle: 'À propos de cette liste',
  },
  item: {
    /** Under an item's name: the other names lists give it. */
    alsoListedAs: 'Aussi référencé sous : {names}',
    /** When an item is itself one of the lists; <1> links to its list page. */
    isList: 'Cet élément est lui-même une liste de la bibliothèque : <1>l’ouvrir</1>.',
    gone: 'Ce dépôt n’existe plus sur GitHub.',
    factsAsOf: 'Données GitHub au {date}.',
    /** Beside one of the lists an item is in, when that list calls it by another name. */
    listedAs: 'référencé sous « {name} »',
    attribution: 'Cité par les listes ci-dessus. Suivez une liste pour lire ce qu’en disent ses curateurs. Pour proposer une modification, ouvrez une issue sur l’une de ces listes.',
    /** The item's one outbound link, as a button: to its repository, or to its site ({host}, e.g. example.com). */
    openGitHub: 'Ouvrir sur GitHub ↗',
    visit: 'Visiter {host} ↗',
    /** A heading over other projects of the same GitHub owner; {owner} is a login. */
    moreFrom: 'Plus de {owner}',
    /** Under them: a link to the owner's page. */
    allFrom: p({ one: '{n} projet de {owner}', many: 'Les {n} de projets de {owner}', other: 'Les {n} projets de {owner}' }),
    /** The label over an item's topic chips. */
    topics: 'Sujets',
    /** Under "What is listed alongside {name}?". */
    alongsideNote: 'Des projets qui partagent une section avec lui dans une liste. Les listes ne disent pas qu’ils sont des alternatives.',
    q: {
      /** Headings of an item page, as the questions a visitor asks; {name} is the item. */
      lists: 'Quelles listes awesome citent {name} ?',
      maintained: '{name} est-il encore maintenu ?',
      alongside: 'Qu’est-ce qui est cité à côté de {name} ?',
    },
    a: {
      /** The answer under "Is {name} still maintained?", by the repository's state. {date} is its last push, {asOf} the data's date. The site says what GitHub says, and when. */
      active: 'Son dernier push date du {date} et il n’est pas archivé, selon les données du {asOf}.',
      /** "Two years" is the site's rule for quiet (730 days). */
      quiet: 'Aucun push depuis le {date}, plus de deux ans avant le {asOf}. Il n’est pas archivé.',
      archived: 'Non. Son propriétaire l’a archivé ; son dernier push date du {date}.',
    },
  },
  items: {
    h1: 'Éléments',
    searchItems: 'Rechercher des éléments',
    /** After the count of results, when a search found more than can be ranked. */
    bestOnly: ' (les meilleurs résultats seulement)',
    kind: 'Type',
    status: 'État',
    language: 'Langage',
    licence: 'Licence',
    topic: 'Sujet',
    category: 'Catégorie',
    list: 'Liste',
    stars: 'Étoiles',
    namedBy: 'Cité par',
    /** Facet values: "1,000+ stars", "in 5+ lists". */
    starsAtLeast: '{n}+ étoiles',
    inAtLeast: 'dans {n}+ listes',
    /** On /items with one language, before up to six lists most of whose repositories are in it: {label} is the language. */
    mostlyIn: 'Listes surtout en {label}',
  },
  owner: {
    listsTheyKeep: 'Listes maintenues',
    theirProjects: 'Ses projets cités par des listes',
    /** A link under an owner's projects to all of them on the Items page. */
    allInItems: p({ one: 'Voir {n} dans Éléments', many: 'Voir les {n} dans Éléments', other: 'Voir les {n} dans Éléments' }),
  },
  search: {
    h1: 'Recherche',
    lists: 'Listes',
    sections: 'Sections',
    items: 'Éléments',
    /** Beside a section found by search: the list it is in. */
    inList: 'dans {list}',
    noItems: 'Aucun élément ne correspond.',
    allItems: p({ one: 'Voir {n} élément', many: 'Voir les {n} d’éléments', other: 'Voir les {n} éléments' }),
  },
  notFound: {
    h1: 'Rien à cette adresse',
    /** Above a few pages that might be what the visitor wanted. */
    perhaps: 'Peut-être',
  },
  about: {
    h1: 'À propos de {site}',
    /** <1> links to the index of awesome lists. {lists}, {items} are count plurals ("671 lists"). */
    intro: '{site} est une bibliothèque gratuite de toutes les listes awesome de l’<1>index des listes awesome</1> et de leur contenu : {lists}, les {items} qu’elles citent, et l’endroit où chaque liste cite chacun d’eux.',
    /** The About page's headings are the questions a visitor asks; {site} is the site's name. */
    shownTitle: 'Que montre {site} ?',
    shown: 'Le site affiche des noms, des sections, des liens et des faits, ainsi que nos propres mots. Il n’affiche jamais la description d’un curateur ou du propriétaire d’un dépôt. Le résumé d’une liste est le nôtre ; ce qu’une liste dit d’une entrée reste sur la liste, à un lien de distance.',
    attributionTitle: 'D’où viennent les données, et à qui reviennent-elles ?',
    attribution: 'La sélection et l’ordre de chaque liste appartiennent aux personnes qui la maintiennent. Chaque page de liste indique où se trouve la liste et le commit auquel elle a été lue. Les données sur les dépôts (étoiles, dernier push, langage, licence, sujets) viennent de GitHub.',
    leaveOutTitle: 'Comment une liste est-elle retirée ?',
    /** <1> links to this project's issues on GitHub. */
    leaveOut: 'Vous maintenez une liste et souhaitez qu’elle soit retirée ? <1>Ouvrez une issue sur le dépôt de ce projet</1> en nommant la liste. Elle sera retirée au prochain build : ses entrées ne seront plus lues et sa page sera supprimée.',
    coverageTitle: 'Que couvre-t-il ?',
    /** {ok}, {partial}, {unparsed} are plain numbers. */
    coverageLists: 'Listes : {ok} lues en entier, {partial} en partie, {unparsed} pas encore lues.',
    /** As above, when some lists are gone from GitHub; {gone} is a plain number. */
    coverageListsGone: 'Listes : {ok} lues en entier, {partial} en partie, {unparsed} pas encore lues, {gone} disparues de GitHub.',
    /** {items} is a count plural ("116,162 items"); the rest are plain numbers. */
    coverageItems: '{items} : {repo} dépôts, {site} sites, {video} vidéos, {article} articles, {package} paquets, {paper} publications.',
    coverageTwoOrMore: 'Éléments cités par au moins deux listes : {n}.',
    coverageRepos: 'Dépôts : {active} actifs, {quiet} inactifs (aucun push depuis deux ans), {archived} archivés, {gone} disparus.',
    freshTitle: 'Les données sont-elles à jour ?',
    /** {date} is the day this copy of the data was finished. */
    fresh: 'Les listes et les données de GitHub sont relues chaque nuit. Cette copie a été terminée le {date}.',
    aiTitle: 'Les assistants d’IA et les robots d’indexation peuvent-ils l’utiliser ?',
    /** <1> links to /llms.txt; robots.txt, /llms.txt and .md are names of files and stay as they are. */
    ai: 'Oui. robots.txt les autorise, <1>/llms.txt</1> décrit le site et chaque liste a une copie Markdown à son adresse suivie de .md. La sélection et l’ordre d’une liste appartiennent à ses curateurs : citez la liste sur GitHub pour cela, et {site} pour les nombres et pour savoir quelles listes citent un projet.',
  },
  /**
   * Sentences that open a page, made of its own data. Names in them are links; never a curator's or an owner's words.
   */
  sum: {
    /** The home page. {lists} and {items} are count plurals ("671 lists"), {date} a date. */
    home: 'Cherchez parmi {items} que les gens recommandent : projets, applications et guides réunis à partir de {lists} tenues à la main sur GitHub. {site} est gratuit et relu chaque nuit ; données au {date}.',
    /** A category of /lists: {category} is its name, {names} three list names. */
    category: p({ one: 'La catégorie {category} compte {n} liste awesome : {names}.', many: 'La catégorie {category} compte {n} de listes awesome. Celles qui ont le plus d’étoiles sont {names}.', other: 'La catégorie {category} compte {n} listes awesome. Celles qui ont le plus d’étoiles sont {names}.' }),
    /** After a summary: {date} is a date. */
    asOf: 'Données au {date}.',
    list: {
      /** A list page, after our summary. {name} is the list, {repo} owner/repo, {owner} a login, {items} and {sections} count plurals. */
      what: '{name} est la liste awesome {repo}, tenue par {owner} sur GitHub. Elle cite {items} dans {sections}.',
      /** The same, for a list whose entries could not be read. */
      whatUnread: '{name} est la liste awesome {repo}, tenue par {owner} sur GitHub.',
      /** {stars} is a count plural ("196,233 stars"), {date} a date. */
      github: 'Elle a {stars} sur GitHub et son dernier push date du {date}.',
      /** {sections} are three section titles, each with its count: "Command Line (105), …". */
      sections: 'Ses plus grandes sections sont {sections}.',
      /** {names} are five project names. */
      top: 'Les projets qui ont le plus d’étoiles sont {names}.',
      /** {language} is a programming language, e.g. "Go". */
      lang: 'La plupart de ses dépôts sont écrits en {language}.',
    },
    items: {
      /** /items with one language: {label} is the language. */
      lang: p({ one: '{n} projet cité par des listes awesome est écrit en {label}.', many: '{n} de projets cités par des listes awesome sont écrits en {label}.', other: '{n} projets cités par des listes awesome sont écrits en {label}.' }),
      /** /items with one topic: {label} is a GitHub topic. */
      topic: p({ one: '{n} projet cité par des listes awesome porte le sujet GitHub {label}.', many: '{n} de projets cités par des listes awesome portent le sujet GitHub {label}.', other: '{n} projets cités par des listes awesome portent le sujet GitHub {label}.' }),
      /** /items with one licence: {label} is the licence, e.g. "MIT". */
      license: p({ one: '{n} projet cité par des listes awesome est sous licence {label}.', many: '{n} de projets cités par des listes awesome sont sous licence {label}.', other: '{n} projets cités par des listes awesome sont sous licence {label}.' }),
      /** /items with one kind: {label} is the kind's word, e.g. "video". */
      kind: p({ one: '{n} élément cité par des listes awesome est du type {label}.', many: '{n} d’éléments cités par des listes awesome sont du type {label}.', other: '{n} éléments cités par des listes awesome sont du type {label}.' }),
      /** After one of the four: {names} are five names. */
      top: 'Ceux que le plus de listes citent sont {names}.',
    },
    item: {
      /** An item page's first sentence. {name} is the repository, {language} e.g. "Go", {owner} a login, {stars} a count plural. */
      repoLang: '{name} est un dépôt {language} de {owner} sur GitHub avec {stars}.',
      /** The same, with no language known. */
      repo: '{name} est un dépôt de {owner} sur GitHub avec {stars}.',
      /** The same, with no stars known. */
      repoPlain: '{name} est un dépôt de {owner} sur GitHub.',
      /** Anything else, one sentence a kind: {name} is its name, {host} where it is (example.com). */
      kind: {
        repo: '{name} est un dépôt sur {host}.',
        site: '{name} est un site web sur {host}.',
        video: '{name} est une vidéo sur {host}.',
        article: '{name} est un article sur {host}.',
        package: '{name} est un paquet sur {host}.',
        paper: '{name} est un article scientifique sur {host}.',
      },
      /** The second sentence: {lists} are up to three lists, each "Go (under Web Frameworks)", and perhaps "2 more". */
      lists: p({ one: 'Une liste awesome le cite : {lists}.', many: '{n} de listes awesome le citent : {lists}.', other: '{n} listes awesome le citent : {lists}.' }),
      /** One of those lists: {list} is its name, {section} the title of the section that holds the item. */
      listUnder: '{list} (dans {section})',
      /** After three lists: how many more name it. */
      more: p({ one: '{n} autre', many: '{n} d’autres', other: '{n} autres' }),
      /** The third sentence, for a repository: {date} is a date. */
      pushed: 'Son dernier push date du {date}.',
    },
    owner: {
      /** An owner page: {display} is a login, {lists} and {projects} count plurals. */
      both: '{display} tient {lists} indexées ici, et des listes awesome citent {projects} de ce compte.',
      /** The same, with no projects named. */
      lists: '{display} tient {lists} indexées ici.',
      /** The same, with no lists kept. */
      projects: 'Des listes awesome citent {projects} de {display}.',
    },
  },
  /** Titles (in the browser's tab and in search results) and descriptions (under the title in search results). */
  meta: {
    /** Aim at 60 characters or fewer (30 for Chinese, Japanese, Korean). Descriptions: 70 to 160 (80). */
    home: {
      /** {site} is the site's name. */
      title: 'Les meilleurs outils et ressources gratuits sur tout sujet | {site}',
      /** {n} is the number of lists; {items} the number of projects, already formatted. */
      description: p({
        one: 'Cherchez parmi {items} projets, applications et guides gratuits et open source issus de {n} liste GitHub tenue à la main. Par sujet, langage ou popularité.',
        many: 'Cherchez parmi {items} projets, applications et guides gratuits et open source issus de {n} de listes GitHub tenues à la main. Par sujet, langage ou popularité.',
        other: 'Cherchez parmi {items} projets, applications et guides gratuits et open source issus de {n} listes GitHub tenues à la main. Par sujet, langage ou popularité.',
      }),
    },
    lists: {
      title: p({ one: '{n} liste awesome', many: 'Les {n} de listes awesome', other: 'Les {n} listes awesome' }),
      description: p({
        one: '{n} liste awesome avec sa taille, ses étoiles et notre résumé en une ligne.',
        many: '{n} de listes awesome avec leur taille, leurs étoiles et notre résumé en une ligne.',
        other: '{n} listes awesome avec leur taille, leurs étoiles et notre résumé en une ligne.',
      }),
    },
    category: {
      /** {category} is a category's name, e.g. "Platforms". */
      title: p({ one: '{category} : {n} liste awesome', many: '{category} : {n} de listes awesome', other: '{category} : {n} listes awesome' }),
      description: p({
        one: '{n} liste awesome dans la catégorie {category}, avec sa taille, ses étoiles et son résumé.',
        many: '{n} de listes awesome dans la catégorie {category}, avec taille, étoiles et résumé.',
        other: '{n} listes awesome dans la catégorie {category}, avec taille, étoiles et résumé.',
      }),
    },
    /** A later page of a listing: {title} is the first page's title. */
    page: '{title}, page {page}',
    list: {
      /** {name} is the list's name, {repo} its repository's (awesome-nodejs). */
      title: p({ one: '{name} ({repo}) : une liste awesome de {n} élément', many: '{name} ({repo}) : une liste awesome de {n} d’éléments', other: '{name} ({repo}) : une liste awesome de {n} éléments' }),
      /** When the list has no summary of ours; {repo} is github.com/owner/repo. */
      description: '{name}, une liste awesome maintenue sur {repo}.',
    },
    item: {
      /** A repository: {repo} is owner/repo. */
      repoTitle: p({ one: '{repo} : dans {n} liste awesome', many: '{repo} : dans {n} de listes awesome', other: '{repo} : dans {n} listes awesome' }),
      /** Anything else: {name} is its name. */
      title: p({ one: '{name} : dans {n} liste awesome', many: '{name} : dans {n} de listes awesome', other: '{name} : dans {n} listes awesome' }),
      /** In one list only: {list} is that list's name. */
      repoTitleOne: '{repo} : dans la liste awesome {list}',
      titleOne: '{name} : dans la liste awesome {list}',
      alongside: 'Aux côtés de {names}.',
    },
    owner: {
      /** {display} is a GitHub login. */
      title: '{display} : listes et projets',
    },
    items: {
      title: p({
        one: '{n} projet cité par des listes awesome',
        many: '{n} de projets cités par des listes awesome',
        other: '{n} projets cités par des listes awesome',
      }),
      description: p({
        one: 'Parcourez {n} projet par langage, licence, sujet, étoiles et nombre de listes qui le citent.',
        many: 'Parcourez {n} de projets par langage, licence, sujet, étoiles et nombre de listes qui les citent.',
        other: 'Parcourez {n} projets par langage, licence, sujet, étoiles et nombre de listes qui les citent.',
      }),
      /** One filter: {label} is what it is, e.g. "Go" or "archived" or "1,000+ stars". */
      filteredTitle: p({
        one: '{label} : {n} projet dans des listes awesome',
        many: '{label} : {n} de projets dans des listes awesome',
        other: '{label} : {n} projets dans des listes awesome',
      }),
      filteredDescription: p({
        one: '{label} : {n} projet cité par des listes awesome, avec ses étoiles et les listes qui le citent.',
        many: '{label} : {n} de projets cités par des listes awesome, avec leurs étoiles et les listes qui les citent.',
        other: '{label} : {n} projets cités par des listes awesome, avec leurs étoiles et les listes qui les citent.',
      }),
      /** A search in the items: {q} is what was searched for. */
      matching: 'Éléments correspondant à « {q} »',
    },
    about: {
      title: 'À propos de {site}',
      description: 'Ce que {site} affiche, d’où viennent les données et comment retirer une liste.',
    },
  },
};

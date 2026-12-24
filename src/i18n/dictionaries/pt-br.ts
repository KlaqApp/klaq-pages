import type { Dictionary } from "./en";

export const ptBr: Dictionary = {
  meta: {
    title: "Klaq | Um diário de filmes, séries, livros e jogos",
    description:
      "Registre o que você viu, leu e jogou, com data e nota. Gratuito, sem anúncios. No iPhone pela App Store e no Android em beta.",
  },
  nav: {
    download: "Baixar",
    home: "início",
    skip: "Pular para o conteúdo",
  },
  language: {
    label: "Idioma",
    switchTo: "English",
    short: "EN",
  },
  home: {
    appStore: "Baixar na App\u00a0Store",
    playStore: "Baixar no Google\u00a0Play",
    android: "Beta para Android",
    otherAndroid: "Tem Android?",
    otherIos: "Tem iPhone?",
    hero: {
      title: "Tudo o que você viu, leu e jogou",
      text: "O Klaq é um diário de filmes, séries, livros e jogos. Ele põe a pilha em ordem.",
      shake: "Sacudir a pilha",
      // Shown once the phone's motion sensor is moving the pile.
      motion: "Balance o celular",
    },
    scenes: [
      {
        context: "screen",
        className: "long",
        title: "O próximo da fila",
        text: "Marque um episódio como visto e o seguinte toma o lugar. Filmes e episódios guardam data, nota e reassistidas.",
      },
      {
        context: "books",
        className: "long",
        title: "Cada livro na sua prateleira",
        text: "Quero ler, lendo e lido. O diário de leitura guarda páginas, datas e notas. A busca aceita título, autor ou ISBN.",
      },
      {
        context: "games",
        className: "",
        title: "Até os que você largou",
        text: "Toque num cartucho e ele muda de coluna. Com a conta da Steam vinculada, você também vê as horas jogadas em cada jogo.",
      },
      {
        context: "screen",
        className: "top",
        title: "Seu ritmo, dia por dia",
        text: "As estatísticas mostram quando você mais assiste, lê e joga. No fim do ano, a retrospectiva soma tudo.",
      },
    ],
    final: {
      title: "Guarde tudo no celular",
      text: "Gratuito, sem anúncios, sem assinatura e sem rastreamento. Funciona offline e sincroniza entre aparelhos.",
    },
    credits:
      "Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB. Os dados de livros vêm do Google Books e da Open Library. Os de jogos, da IGDB.",
  },
  beta: {
    title: "Beta para Android",
    text: "O Klaq ainda não está no Google Play. Diga qual conta do Google você usa na loja e envie o pedido por e-mail. O convite chega por e-mail.",
    accountLabel: "E-mail da sua conta do Google Play",
    accountPlaceholder: "voce@gmail.com",
    emailCta: "Pedir acesso por e-mail",
    formCta: "Pedir acesso",
    alternative: "Se nada abrir, escreva para",
    emailSubject: "Quero testar o Klaq no Android",
    emailBody: "Quero testar o Klaq no Android.\n\nE-mail da minha conta do Google Play: ",
    close: "Fechar",
  },
  footer: {
    tagline: "Tudo o que você assiste, lê e joga.",
    legal: "Legal",
    support: "Ajuda e suporte",
    privacy: "Política de Privacidade",
    terms: "Termos e Condições",
    deleteAccount: "Excluir conta",
    contact: "Contato",
    tmdb: "Este produto usa a API do TMDB e dados do IGDB, mas não é endossado nem certificado por eles.",
    rights: "Todos os direitos reservados.",
  },
  legal: {
    effective: "Em vigor desde 26 de novembro de 2026",
    contents: "Nesta página",
    backHome: "Voltar ao início",
    backToTop: "Voltar ao topo",
    translationNotice: "",
    support: {
      title: "Ajuda e suporte",
      description: "Respostas rápidas sobre o Klaq, sincronização offline, conexão com a Steam, privacidade e sua conta.",
    },
    privacy: {
      title: "Política de Privacidade",
      description: "O que o Klaq coleta, por quê, com quem compartilha e como exercer seus direitos.",
    },
    terms: {
      title: "Termos e Condições",
      description: "As regras de uso do Klaq, incluindo as regras da comunidade para reviews e respostas.",
    },
    deleteAccount: {
      title: "Excluir sua conta",
      description: "Como excluir sua conta do Klaq e o que acontece com os seus dados.",
      ctaText: "Preencha o formulário com o e-mail que você usa para entrar no Klaq. Se preferir, peça por e-mail.",
      formCta: "Pedir a exclusão da conta",
      emailCta: "Pedir por e-mail",
      emailSubject: "Excluir minha conta do Klaq",
    },
  },
  notFound: {
    title: "Essa cena foi cortada.",
    text: "A página que você procura não existe ou mudou de lugar.",
    cta: "Voltar ao início",
  },
};

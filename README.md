# Portfólio — Walter Gonçalves

Projeto Next.js (App Router) com internacionalização PT-BR / EN via `next-intl`,
baseado no template "Terminal/Code".

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` — você será redirecionado para `/pt` (idioma padrão).
Para testar em inglês: `http://localhost:3000/en`.

## Estrutura

```
app/
  [locale]/
    layout.tsx     -> layout com provider de i18n
    page.tsx        -> monta as seções da home
components/
  Nav.tsx           -> navegação + botão de troca de idioma
  Hero.tsx
  About.tsx
  Skills.tsx
  Projects.tsx
  Contact.tsx        -> inclui o footer
messages/
  pt.json            -> todos os textos em português
  en.json             -> todos os textos em inglês
i18n/
  routing.ts          -> locales suportados (pt, en)
  navigation.ts       -> helpers de navegação com locale
  request.ts          -> carrega o JSON de mensagens certo
proxy.ts              -> middleware do next-intl (detecta idioma/URL)
```

## Editar o conteúdo

Todo o texto do site vem de `messages/pt.json` e `messages/en.json`.
Para trocar qualquer frase, edite os dois arquivos (mantendo as mesmas chaves).

⚠️ **Atenção**: os projetos descritos atualmente usam dados **fictícios/genéricos**
(não citam a Suprelogic diretamente). Antes de publicar com detalhes reais do seu
estágio, confirme com a empresa o que pode ser divulgado.

## Deploy na Vercel

1. Suba este projeto para um repositório no GitHub.
2. Acesse vercel.com, clique em "Add New Project".
3. Selecione o repositório — a Vercel detecta Next.js automaticamente, não precisa configurar nada.
4. Deploy. Pronto, seu site estará no ar com uma URL gratuita .vercel.app.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS
- next-intl (i18n)

- `so modificando`

# PokeFeed

Uma Pokédex feita com Next.js para explorar cache de dados do servidor, estado na URL e estado do cliente em um app real: scroll infinito, busca, filtro por tipo, favoritos, status base e cadeia evolutiva, tudo em cima da [PokéAPI](https://pokeapi.co).

**Demo ao vivo:** https://pokefeed.vercel.app/

![Home do PokeFeed](./docs/home.jpg)

## Funcionalidades

- Feed com scroll infinito e skeletons de carregamento
- Busca por nome exato, com debounce
- Filtro por tipo sincronizado com a URL (links compartilháveis)
- Favoritos persistidos no navegador
- Cards coloridos conforme o tipo do Pokémon, com labels de tipo
- Página de detalhe com barras de status base e cadeia evolutiva
- Prefetch dos detalhes ao passar o mouse no card
- Títulos de página dinâmicos e favicon

## Stack

| Tecnologia | Por que está aqui |
|---|---|
| Next.js (App Router) + TypeScript | Rotas, renderização e código tipado |
| Tailwind CSS | Estilização e layout responsivo |
| TanStack Query | Estado do servidor: cache, queries infinitas, queries dependentes, prefetch |
| Zustand (`persist`) | Estado global do cliente para os favoritos |
| nuqs | Estado do filtro mantido na URL |
| Vitest + Testing Library | Testes unitários e de componente |

## Como rodar

```bash
git clone https://github.com/ArthurLp08/pokefeed
cd pokefeed
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Testes

```bash
npm test
```

Cobertura: `flattenChain` (cadeias lineares, sem evolução e ramificadas), `getId`, a store de favoritos, o `FavoriteButton` e o `PokemonSearch` (com `fetch` mockado, incluindo o comportamento do debounce).

## Decisões técnicas

**Onde cada tipo de estado mora.**
Os dados da API ficam no TanStack Query para facilitar e otimizar as requisições, o filtro de tipo fica na URL (nuqs) para que a página exata possa ser compartilhada via URL e os favoritos ficam no Zustand para garantir a persistência dos favoritos localmente sem depender de banco de dados externo.

**Query keys compartilhadas.**
A busca, os cards e a página de detalhe usam a mesma chave `["pokemon", name]`, então um Pokémon buscado uma vez abre instantaneamente em qualquer lugar, diminuindo a quantidade de requisições e otimizando a navegação e o carregamento do site.

**Stale time de 60 segundos.**
Os dados de Pokémon quase nunca mudam, então não faz sentido refazer a busca toda vez que o usuário volta para uma tela ou troca de aba. Com o `staleTime` padrão (0), o dado já nasce "velho" e o TanStack Query o rebusca em segundo plano a cada um desses gatilhos. Com 60 segundos, o dado fica "fresco" e o Query o usa direto do cache, evitando requisições repetidas.

**Prefetch no hover.**
No hover, a query já busca o Pokémon para reduzir o loading na hora de carregar os detalhes dele. Infelizmente essa redução se limita ao desktop, já que dispositivos de toque não têm hover.

**Skeletons com o mesmo tamanho dos cards reais.**
Para melhorar a experiência do usuário, o skeleton e seus elementos têm o mesmo tamanho dos cards reais, evitando o layout shift (CLS) quando os dados chegam.

**`flattenChain` recursiva.**
A primeira versão usava um `while` que seguia apenas `evolves_to[0]`, ou seja, um único caminho. Isso funciona para cadeias lineares (Charmander), mas em cadeias ramificadas, como a do Eevee, as outras evoluções (Jolteon, Flareon...) eram ignoradas sem nenhum erro. A versão recursiva chama a própria função para cada filho em `evolves_to`, então todos os ramos são visitados. O caso base é implícito: um Pokémon sem evoluções tem `evolves_to` vazio, o `for` não executa e a recursão para.

**Queries dependentes nas evoluções.**
A URL da cadeia vem da resposta da species, então a segunda query usa `enabled` para esperar a primeira, tendo em vista que é uma query dependente de outra. Isso evita que ocorra um erro no fetch devido à falta da query anterior.

## Limitações conhecidas

- A busca só encontra nomes exatos, porque a PokéAPI não tem endpoint de busca parcial.
- A cadeia evolutiva é achatada, então evoluções ramificadas (ex.: Eevee) aparecem em sequência.
- As barras de status usam um máximo fixo (`MAX_STAT`), e as cores vermelho/verde dependem do número ao lado de cada barra para acessibilidade.

## Créditos

Dados da [PokéAPI](https://pokeapi.co). Pokémon e suas artes pertencem à Nintendo, Game Freak e The Pokémon Company; este é um projeto de estudo sem fins comerciais.
# Fit Store

Aplicação de loja virtual desenvolvida com React e Vite como parte do projeto de avaliação do curso.

## Objetivo

A Fit Store é uma loja virtual de produtos fitness que permite ao usuário visualizar produtos, pesquisar itens, consultar detalhes, adicionar produtos ao carrinho e simular uma compra por meio de um formulário de pagamento.

## Funcionalidades

- Catálogo com 12 produtos distribuídos em diferentes categorias.
- Exibição de produtos com imagens, descrições e preços.
- Busca de produtos por nome.
- Mensagem quando nenhum produto é encontrado e opção para limpar a busca.
- Página de detalhes individuais dos produtos.
- Carrinho de compras com gerenciamento de quantidades.
- Adição e remoção de produtos do carrinho.
- Cálculo automático de subtotais e valor total.
- Indicador da quantidade de itens no cabeçalho.
- Formulário de pagamento com validação de dados.
- Validação dos dados utilizando React Hook Form e Zod.
- Simulação de processamento do pagamento.
- Cartões terminados em zero são direcionados para a página de falha.
- Pagamentos aprovados direcionam para a página de sucesso.
- Limpeza do carrinho após a compra aprovada.
- Página de erro para rotas não encontradas.
- Layout responsivo para diferentes tamanhos de tela.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- JSX
- React Router DOM
- React Hook Form
- Zod
- CSS
- Git e GitHub

## Organização do projeto

O projeto foi estruturado de forma modular, separando componentes, páginas, dados, contextos, hooks e funções utilitárias.

Principais diretórios:

- `src/components`: componentes reutilizáveis da aplicação.
- `src/contexts`: gerenciamento global do carrinho.
- `src/data`: dados dos produtos.
- `src/hooks`: lógica reutilizável, incluindo processamento de pagamento.
- `src/pages`: páginas da aplicação.
- `src/utils`: funções auxiliares.

## Rotas da aplicação

- `/` — Redirecionamento para o catálogo.
- `/produtos` — Listagem e busca de produtos.
- `/produtos/:id` — Detalhes de um produto.
- `/carrinho` — Carrinho de compras.
- `/pagamento` — Formulário de pagamento.
- `/sucesso` — Confirmação da compra.
- `/falha` — Pagamento não aprovado.
- Rota não encontrada — Página 404.

## Como executar o projeto

Clone o repositório e acesse a pasta do projeto.

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço disponibilizado pelo Vite no navegador.

Para gerar a versão de produção:

```bash
npm run build
```

## Fluxo de compra

O usuário acessa o catálogo, pesquisa ou seleciona um produto e pode consultar seus detalhes. Os itens escolhidos são adicionados ao carrinho, onde é possível alterar quantidades e visualizar o valor total.

Ao prosseguir para o pagamento, o usuário preenche os dados solicitados. A aplicação simula o processamento: cartões cujo número termina em zero são direcionados para a página de falha; os demais são direcionados para a página de sucesso, com a limpeza do carrinho.

## Organização do desenvolvimento

O desenvolvimento foi realizado utilizando Git e GitHub, com organização por branches para desenvolvimento e integração das funcionalidades.

A versão final do projeto está disponível na branch `main`.

## Planejamento

O planejamento e acompanhamento das etapas do projeto foram realizados por meio do Trello.

**Quadro do projeto:** [Inserir link do Trello]

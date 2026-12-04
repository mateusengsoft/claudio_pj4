# Catálogo de Produtos (Vitrine)

## Objetivo
Aplicação web de catálogo de produtos com login e carrinho de compras, desenvolvida com Vue.js 3, Vue Router e Vite.

## Tecnologias
- Vue.js 3 (`<script setup>`)
- Vue Router 4
- Vite
- JavaScript
- CSS3

## Funcionalidades
- Tela de login com validação, mensagem de erro e opção de mostrar a senha
- Rota do catálogo protegida por `router.beforeEach` (sem login, volta para `/login`)
- Nome do usuário logado e botão **Sair** no topo do catálogo
- Produtos com imagem, nome e preço em formato de etiqueta (R$ formatado em pt-BR)
- Busca em tempo real por nome, com contagem de resultados
- Contador de itens na sacola atualizado sem recarregar a página
- Layout responsivo (desktop e celular)

## Estrutura
```
src/
├── components/
│   └── ProductCard.vue
├── router/
│   └── index.js        # rotas + proteção com beforeEach
├── views/
│   ├── LoginView.vue
│   └── CatalogoView.vue
├── App.vue             # apenas <router-view />
├── main.js
└── style.css           # cores, fontes e estilos globais
```

## Como executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Abra `http://localhost:5173` no navegador.

### Conta de teste
- E-mail: `admin@teste.com`
- Senha: `123456`

Na tela de login também dá para clicar na etiqueta amarela para preencher os dados.

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const usuario = ref({ nome: 'Visitante' })

const busca = ref('')
const totalCarrinho = ref(0)

const produtos = ref([
  { id: 1, nome: 'Tênis Esportivo', preco: 199.9, imagem: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop' },
  { id: 2, nome: 'Mochila Urbana', preco: 149.9, imagem: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop' },
  { id: 3, nome: 'Camiseta Básica', preco: 59.9, imagem: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop' },
  { id: 4, nome: 'Óculos de Sol', preco: 89.9, imagem: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop' },
  { id: 5, nome: 'Relógio Clássico', preco: 299.9, imagem: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop' },
  { id: 6, nome: 'Boné Casual', preco: 49.9, imagem: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=600&fit=crop' }
])

const produtosFiltrados = computed(() =>
  produtos.value.filter((p) =>
    p.nome.toLowerCase().includes(busca.value.trim().toLowerCase())
  )
)

const textoCarrinho = computed(() =>
  totalCarrinho.value === 1 ? '1 item' : `${totalCarrinho.value} itens`
)

onMounted(() => {
  const dados = localStorage.getItem('usuarioLogado')
  if (dados) usuario.value = JSON.parse(dados)
})

function sair() {
  localStorage.removeItem('usuarioLogado')
  router.push('/login')
}
</script>

<template>
  <div class="catalogo">
    <header class="topo">
      <p class="marca">Vitrine</p>

      <div class="topo-direita">
        <span class="sacola" aria-live="polite">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 8h14l-1.2 12H6.2L5 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2" />
          </svg>
          Sacola: {{ textoCarrinho }}
        </span>

        <span class="usuario">
          <span class="avatar" aria-hidden="true">{{ usuario.nome.charAt(0) }}</span>
          <span class="usuario-nome">Olá, {{ usuario.nome }}</span>
        </span>

        <button type="button" class="sair" @click="sair">Sair</button>
      </div>
    </header>

    <main class="conteudo">
      <div class="cabecalho">
        <h1>Catálogo de produtos</h1>

        <div class="busca">
          <label for="busca" class="sr-only">Buscar produto</label>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <input
            id="busca"
            v-model="busca"
            type="search"
            placeholder="Buscar produto"
            autocomplete="off"
          />
        </div>
      </div>

      <p class="contagem">
        {{ produtosFiltrados.length }}
        {{ produtosFiltrados.length === 1 ? 'produto' : 'produtos' }}
        <template v-if="busca.trim()"> para “{{ busca.trim() }}”</template>
      </p>

      <div v-if="produtosFiltrados.length === 0" class="vazio">
        <p class="vazio-titulo">Nenhum produto com esse nome.</p>
        <p>Tente outra palavra ou limpe a busca para ver tudo.</p>
        <button type="button" class="botao" @click="busca = ''">Limpar busca</button>
      </div>

      <div v-else class="grid">
        <ProductCard
          v-for="produto in produtosFiltrados"
          :key="produto.id"
          :nome="produto.nome"
          :preco="produto.preco"
          :imagem="produto.imagem"
          @adicionar="totalCarrinho++"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.catalogo {
  min-height: 100vh;
}

/* Barra superior */
.topo {
  background: var(--tinta);
  color: #fff;
  padding: 14px clamp(16px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.marca {
  font-family: var(--fonte-titulo);
  font-weight: 800;
  font-size: 1.375rem;
  letter-spacing: -0.02em;
}

.topo-direita {
  display: flex;
  align-items: center;
  gap: 20px;
}

.sacola {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--etiqueta);
  color: var(--tinta);
  font-weight: 600;
  font-size: 0.9375rem;
  padding: 6px 12px;
  border-radius: 999px;
  font-variant-numeric: tabular-nums;
}

.usuario {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9375rem;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #323a52;
  font-family: var(--fonte-titulo);
  font-weight: 700;
}

.sair {
  background: none;
  border: 1.5px solid #4a5370;
  color: #fff;
  border-radius: var(--raio);
  padding: 6px 14px;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.sair:hover {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.06);
}

/* Conteúdo */
.conteudo {
  max-width: 1160px;
  margin: 0 auto;
  padding: 48px clamp(16px, 4vw, 48px) 80px;
}

.cabecalho {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

h1 {
  font-family: var(--fonte-titulo);
  font-weight: 800;
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  line-height: 1;
  letter-spacing: -0.035em;
}

.busca {
  position: relative;
  flex: 0 1 340px;
  color: var(--tinta-suave);
}

.busca svg {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.busca input {
  width: 100%;
  background: var(--papel);
  border: 1.5px solid var(--linha);
  border-radius: var(--raio);
  padding: 12px 14px 12px 42px;
  font-size: 1rem;
  color: var(--tinta);
  transition: border-color 0.15s ease;
}

.busca input:focus-visible {
  outline: none;
  border-color: var(--cobalto);
  box-shadow: 0 0 0 3px rgba(47, 75, 219, 0.2);
}

.contagem {
  margin: 20px 0 32px;
  padding-bottom: 16px;
  border-bottom: 1.5px solid var(--linha);
  color: var(--tinta-suave);
  font-size: 0.9375rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 40px 28px;
}

.vazio {
  padding: 48px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  color: var(--tinta-suave);
}

.vazio-titulo {
  font-family: var(--fonte-titulo);
  font-weight: 700;
  font-size: 1.5rem;
  color: var(--tinta);
}

.vazio .botao {
  margin-top: 12px;
}

@media (max-width: 640px) {
  .usuario-nome {
    display: none;
  }

  .topo-direita {
    gap: 12px;
  }

  .conteudo {
    padding-top: 32px;
  }

  .busca {
    flex-basis: 100%;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 16px;
  }
}
</style>

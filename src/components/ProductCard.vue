<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  nome: { type: String, required: true },
  preco: { type: Number, required: true },
  imagem: { type: String, required: true }
})

const emit = defineEmits(['adicionar'])

const precoFormatado = computed(() =>
  props.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
)

// Feedback rápido quando o produto entra na sacola
const adicionado = ref(false)
let timer

function adicionar() {
  emit('adicionar')
  adicionado.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (adicionado.value = false), 1200)
}
</script>

<template>
  <article class="produto">
    <div class="foto">
      <img :src="imagem" :alt="nome" loading="lazy" />
      <span class="preco">{{ precoFormatado }}</span>
    </div>

    <h3>{{ nome }}</h3>

    <button
      type="button"
      class="adicionar"
      :class="{ ok: adicionado }"
      @click="adicionar"
    >
      {{ adicionado ? 'Adicionado' : 'Adicionar à sacola' }}
    </button>
  </article>
</template>

<style scoped>
.produto {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.foto {
  position: relative;
}

.foto img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 14px;
  background: #d9dee6;
}

/* Etiqueta de preço colada no canto da foto */
.preco {
  position: absolute;
  left: 12px;
  bottom: -10px;
  background: var(--etiqueta);
  color: var(--tinta);
  font-family: var(--fonte-titulo);
  font-weight: 700;
  font-size: 1.0625rem;
  font-variant-numeric: tabular-nums;
  padding: 6px 12px 6px 22px;
  border-radius: 4px 10px 10px 4px;
  transform: rotate(-3deg);
  box-shadow: 0 2px 0 rgba(28, 34, 51, 0.18);
}

.preco::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 50%;
  width: 7px;
  height: 7px;
  margin-top: -3.5px;
  border-radius: 50%;
  background: var(--vitrine);
}

h3 {
  margin-top: 10px;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
}

.adicionar {
  align-self: stretch;
  background: transparent;
  color: var(--cobalto);
  border: 1.5px solid var(--cobalto);
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.adicionar:hover {
  background: var(--cobalto);
  color: #fff;
}

.adicionar.ok {
  background: var(--tinta);
  border-color: var(--tinta);
  color: #fff;
}
</style>

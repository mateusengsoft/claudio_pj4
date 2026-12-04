<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)
const mostrarSenha = ref(false)

// Usuário de teste (simulação - em produção viria de uma API)
const usuarioValido = {
  nome: 'Admin',
  email: 'admin@teste.com',
  senha: '123456'
}

function preencherTeste() {
  email.value = usuarioValido.email
  senha.value = usuarioValido.senha
  erro.value = ''
}

async function login() {
  erro.value = ''

  if (!email.value || !senha.value) {
    erro.value = 'Preencha o e-mail e a senha para entrar.'
    return
  }

  carregando.value = true

  // Simula o tempo de resposta de um servidor
  await new Promise((resolve) => setTimeout(resolve, 600))

  const emailOk = email.value.trim().toLowerCase() === usuarioValido.email
  const senhaOk = senha.value === usuarioValido.senha

  if (emailOk && senhaOk) {
    localStorage.setItem(
      'usuarioLogado',
      JSON.stringify({ nome: usuarioValido.nome, email: usuarioValido.email })
    )
    router.push('/catalogo')
  } else {
    erro.value = 'E-mail ou senha incorretos. Confira os dados e tente de novo.'
    senha.value = ''
  }

  carregando.value = false
}
</script>

<template>
  <div class="login">
    <section class="painel" aria-hidden="true">
      <p class="marca">Vitrine</p>

      <div class="painel-meio">
        <h2 class="chamada">Tudo o que você usa no dia a dia, num lugar só.</h2>
        <ul class="miniaturas">
          <li><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=240&h=240&fit=crop" alt="" /></li>
          <li><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=240&h=240&fit=crop" alt="" /></li>
          <li><img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=240&h=240&fit=crop" alt="" /></li>
        </ul>
      </div>

      <p class="rodape-painel">Projeto acadêmico com Vue 3</p>
    </section>

    <main class="area-form">
      <div class="form-caixa">
        <p class="marca marca-mobile">Vitrine</p>

        <h1>Entrar</h1>
        <p class="subtitulo">Acesse o catálogo com seu e-mail e senha.</p>

        <form @submit.prevent="login" novalidate>
          <div class="campo">
            <label for="email">E-mail</label>
            <input
              id="email"
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="voce@exemplo.com"
              :aria-invalid="!!erro"
              required
            />
          </div>

          <div class="campo">
            <label for="senha">Senha</label>
            <div class="senha-wrap">
              <input
                id="senha"
                v-model="senha"
                :type="mostrarSenha ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Sua senha"
                :aria-invalid="!!erro"
                required
              />
              <button
                type="button"
                class="ver-senha"
                :aria-pressed="mostrarSenha"
                @click="mostrarSenha = !mostrarSenha"
              >
                {{ mostrarSenha ? 'Ocultar' : 'Mostrar' }}
              </button>
            </div>
          </div>

          <p v-if="erro" class="erro" role="alert">{{ erro }}</p>

          <button type="submit" class="botao entrar" :disabled="carregando">
            {{ carregando ? 'Entrando…' : 'Entrar' }}
          </button>
        </form>

        <button type="button" class="etiqueta-teste" @click="preencherTeste">
          <span class="etiqueta-furo" aria-hidden="true"></span>
          <span class="etiqueta-texto">
            <strong>Conta de teste</strong>
            admin@teste.com<br />
            senha 123456
          </span>
          <span class="etiqueta-acao">Toque para preencher</span>
        </button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.login {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(320px, 5fr) 6fr;
}

/* Painel escuro à esquerda */
.painel {
  background: var(--tinta);
  color: #fff;
  padding: 40px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
}

.marca {
  font-family: var(--fonte-titulo);
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: -0.02em;
}

.chamada {
  font-family: var(--fonte-titulo);
  font-weight: 700;
  font-size: clamp(2rem, 3.4vw, 3.25rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  max-width: 14ch;
}

.miniaturas {
  list-style: none;
  display: flex;
  margin-top: 40px;
}

.miniaturas li {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid var(--tinta);
  margin-left: -18px;
}

.miniaturas li:first-child {
  margin-left: 0;
}

.miniaturas img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rodape-painel {
  font-size: 0.875rem;
  color: #a7aec0;
}

/* Formulário */
.area-form {
  display: grid;
  place-items: center;
  padding: 48px 24px;
}

.form-caixa {
  width: 100%;
  max-width: 380px;
}

.marca-mobile {
  display: none;
  margin-bottom: 32px;
}

h1 {
  font-family: var(--fonte-titulo);
  font-weight: 700;
  font-size: 2.25rem;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.subtitulo {
  color: var(--tinta-suave);
  margin-top: 6px;
  margin-bottom: 32px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-weight: 600;
  font-size: 0.9375rem;
}

input {
  width: 100%;
  background: var(--papel);
  border: 1.5px solid var(--linha);
  border-radius: var(--raio);
  padding: 12px 14px;
  font-size: 1rem;
  transition: border-color 0.15s ease;
}

input::placeholder {
  color: #9aa1b1;
}

input:hover {
  border-color: #b3bbc8;
}

input:focus-visible {
  outline: none;
  border-color: var(--cobalto);
  box-shadow: 0 0 0 3px rgba(47, 75, 219, 0.2);
}

input[aria-invalid='true'] {
  border-color: var(--erro);
}

.senha-wrap {
  position: relative;
}

.senha-wrap input {
  padding-right: 84px;
}

.ver-senha {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: 0;
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--cobalto);
}

.ver-senha:hover {
  background: #eef1fd;
}

.erro {
  color: var(--erro);
  font-size: 0.9375rem;
}

.entrar {
  width: 100%;
  padding: 14px 18px;
  margin-top: 6px;
  font-size: 1rem;
}

/* Etiqueta amarela com a conta de teste */
.etiqueta-teste {
  position: relative;
  margin-top: 40px;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    'furo texto'
    'furo acao';
  align-items: center;
  column-gap: 14px;
  row-gap: 4px;
  width: 100%;
  text-align: left;
  background: var(--etiqueta);
  border: 0;
  border-radius: 6px 14px 14px 6px;
  padding: 14px 18px 14px 16px;
  transform: rotate(-1.5deg);
  transition: transform 0.15s ease;
  line-height: 1.4;
  font-size: 0.9375rem;
}

.etiqueta-teste:hover {
  transform: rotate(0deg);
}

.etiqueta-furo {
  grid-area: furo;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--vitrine);
  box-shadow: inset 0 1px 2px rgba(28, 34, 51, 0.35);
}

.etiqueta-texto {
  grid-area: texto;
}

.etiqueta-texto strong {
  display: block;
  font-family: var(--fonte-titulo);
  font-size: 1.0625rem;
}

.etiqueta-acao {
  grid-area: acao;
  font-size: 0.8125rem;
  color: #5a4a0c;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Celular: painel some, marca aparece em cima do formulário */
@media (max-width: 820px) {
  .login {
    grid-template-columns: 1fr;
  }

  .painel {
    display: none;
  }

  .marca-mobile {
    display: block;
  }

  .area-form {
    place-items: start center;
    padding-top: 40px;
  }
}
</style>

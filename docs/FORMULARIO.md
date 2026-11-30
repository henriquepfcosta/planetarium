# Formulário de novidades e contador de visitas

A página de apresentação (`index.html`) tem um formulário opcional de **nome + e-mail**. Os dados vão para uma planilha do Google por meio de um pequeno script (Google Apps Script), porque o GitHub Pages só serve arquivos e não guarda dados.

## 1. Ligar a planilha (uma vez, uns 5 minutos)

1. Abra a sua planilha no Google Planilhas.
2. Menu **Extensões → Apps Script**.
3. Apague o que estiver no editor e cole todo o conteúdo de [`tools/formulario.gs`](../tools/formulario.gs). Salve (ícone de disquete).
4. Clique em **Implantar → Nova implantação**.
   - Em "Selecionar tipo" (engrenagem), escolha **App da Web**.
   - **Executar como:** Eu.
   - **Quem pode acessar:** Qualquer pessoa.
   - Clique em **Implantar** e autorize com a sua conta Google (aparece um aviso de "app não verificado": clique em *Avançado → Acessar*; é o seu próprio script).
5. Copie a **URL do app da Web** (termina em `/exec`).
6. Cole essa URL em `config.js`, no campo `formulario`, e publique.

O script cria a aba **Inscritos** com as colunas Data, Nome, E-mail, Consentimento e Origem. E-mails repetidos não são gravados de novo.

> Se mudar o script depois, use **Implantar → Gerenciar implantações → editar → Nova versão**, para manter a mesma URL.

## 2. Contador de visitas (GoatCounter, sem cookies)

1. Crie uma conta grátis em goatcounter.com e escolha um código (por exemplo `planetarium`).
2. Ponha esse código em `config.js`, no campo `goatcounter`, e publique.
3. As visitas aparecem em `https://SEU-CODIGO.goatcounter.com`: páginas, origem (Instagram, Google), aparelho e país. Os eventos `abrir-app` e `inscricao` mostram quantos abriram o app pela apresentação e quantos se cadastraram.

## Privacidade (LGPD)

- O formulário exige a caixa de consentimento e aponta para [`privacidade.html`](../privacidade.html).
- Quem pedir para sair: apague a linha da pessoa na planilha.

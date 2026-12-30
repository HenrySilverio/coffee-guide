# Coffee Guide

App de café para iPhone: receitas para V60, prensa e cold brew, cronômetro guiado, cadastro dos seus cafés com foto e um cantinho de bebidas com leite e mel. A primeira versão não usa IA, não tem conta e guarda tudo só no aparelho.

O app é uma página web (`web/index.html`) empacotada com o [Capacitor 9](https://capacitorjs.com), que dá acesso às notificações, à vibração e ao compartilhamento de arquivos do iPhone.

## Rodar no Mac

Precisa de Node.js 24 ou mais novo e do Xcode 27.

```sh
npm install
npm run ios      # monta www/, sincroniza o projeto de iPhone e abre o Xcode
```

No Xcode:

1. Selecione o alvo **App**, aba **Signing & Capabilities**, e escolha o seu time em **Team**. Isso só funciona depois que a Apple aprovar a inscrição no Developer Program. Antes disso, dá para rodar no Simulador.
2. Escolha um simulador de iPhone, ou o seu iPhone ligado por cabo, e aperte **Run**.
3. Para enviar ao TestFlight: **Product > Archive** e depois **Distribute App**.

Sempre que mudar algo em `web/` ou `src/`, rode `npm run sync` antes de compilar. As pastas `www/` e `ios/App/App/public/` são geradas e não ficam no repositório.

## Estrutura

| Caminho | O que é |
|---|---|
| `web/` | O app: uma página só, com fontes e ícones. Abre em qualquer navegador. |
| `src/native.js` | Ponte com o iPhone: notificações, vibração, tela acesa, backup. |
| `scripts/build.mjs` | Copia `web/` para `www/` e junta `src/native.js` com os plugins. |
| `ios/` | Projeto do Xcode, gerado pelo Capacitor e ajustado: só iPhone, só retrato, em português. |
| `brand/` | Ícone e símbolo. |
| `store/` | Textos da App Store, política de privacidade e capturas de tela provisórias. |

## O que é nativo

- **Notificações locais** para cada etapa do preparo e para o fim do cold brew, mesmo com o app fechado.
- **Vibração** a cada etapa e no fim.
- **Tela sempre acesa** durante o preparo.
- **Câmera e fotos** pelo seletor do sistema, com os textos de permissão em português.
- **Backup** pela folha de compartilhar do iPhone.

A página confere se `window.native` existe. No navegador ela usa os substitutos da web ou não faz nada.

## Antes de enviar para a Apple

- **Identificador do app:** hoje é `com.henrysilverio.coffeeguide`, em `capacitor.config.json` e no projeto do Xcode. Depois do primeiro envio ele não muda mais, então troque agora se quiser outro.
- **Teste em iPhone de verdade.** O projeto ainda não foi compilado no Xcode: foi montado e testado no navegador, com os recursos nativos simulados.
- **Capturas de tela** tiradas no Simulador. As de `store/capturas/` vieram do navegador e servem de rascunho.

## Dados

Cafés e preparos ficam no `localStorage` e as fotos no IndexedDB do app. O estado salvo tem versão e é validado ao abrir, então um dado inesperado volta ao padrão sem apagar os cafés.

## Ideias para depois

Guardadas a pedido, ainda sem código.

- **Fotos e links de afiliado dos equipamentos e cafés indicados**, no Guia, em "O que ter em casa". Antes de fazer: conta de afiliado aprovada, fotos próprias ou com licença por escrito, aviso de publicidade ao lado de cada link, e atualizar a política de privacidade e os textos da loja, que hoje dizem "sem anúncios". Na Amazon, link dentro de app só rende comissão depois que ela aprova o app, e precisa abrir no Safari ou no app da Amazon, nunca numa janela dentro do app.
- **Área para os usuários compartilharem experiências**, como uma rede social. Pede conta, servidor e moderação: filtro, denúncia, bloqueio e contato publicado (diretriz 1.2 da Apple), além da LGPD e da Lei 15.211/2025, sobre menores de idade.

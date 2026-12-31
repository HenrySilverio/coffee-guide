# Passo a passo: publicar a versão 1.0 na App Store

Conferido em 31/12/2026 nas páginas de ajuda da Apple, em inglês. Os nomes de menus e botões estão como aparecem lá. Se o seu App Store Connect estiver em português, alguns vêm traduzidos. As telas que pedem login não foram vistas.

## O que já está pronto no projeto

- Bundle ID `com.henrysilverio.coffeeguide`, versão 1.0 (build 1), só iPhone, iOS 16 ou mais novo.
- O Xcode 27.3 atende à exigência de envio de hoje (Xcode 26 ou mais novo) e à de abril de 2027 (SDK do iOS 27).
- Tela de abertura, ícone de 1024 sem transparência, textos de permissão de câmera e de fotos, manifesto de privacidade do app e do Capacitor, e a chave que dispensa as perguntas de criptografia.
- Textos da ficha em `store/app-store.md` e 5 capturas em `store/capturas/ios`, em 1320 x 2868 e sem transparência.

## 1. Conta e contratos, no site, uma vez só

1. Entre em appstoreconnect.apple.com. Se a Apple pedir um documento para conferir a sua identidade, nada abre até ela concluir.
2. Em **Business > Agreements**, aceite o contrato mais recente, se houver um pendente. Saiu uma revisão em 13/10/2026. Para app grátis não é preciso o contrato Paid Apps, nem dados bancários ou fiscais.
3. Na mesma tela, em **Compliance > Digital Services Act > Complete Compliance Requirements**, declare se você é comerciante (trader). A Apple pede isso até de quem não publica na Europa. A decisão é sua. Para um app grátis, sem anúncios e sem compras, o exemplo da própria Apple aponta para "This is not a trader account", que não publica nenhum dado seu. Quem se declara trader tem endereço, telefone e e-mail exibidos na página do app na União Europeia.
4. Em conta individual, o nome que aparece como vendedor na loja é o seu nome legal. Não dá para trocar por uma marca.

## 2. Assinatura, no Xcode

5. No Terminal, atualize o app e abra o projeto:

```bash
cd /Volumes/HenryDocks/dev/coffee-guide
```

```bash
source ~/.nvm/nvm.sh && nvm use 24 && npm run sync
```

```bash
open ios/App/App.xcodeproj
```

6. **Xcode > Settings > Apple Accounts**, botão **+**: entre com a conta do programa de desenvolvedor. A senha e o código de dois fatores são com você.
7. Clique no projeto **App**, no alvo **App** e na aba **Signing & Capabilities**. Se aparecer **Set Up Signing**, clique e escolha o seu time. Se não aparecer, marque **Automatically manage signing** e escolha no campo **Team** o time com o seu nome, não o "Personal Team". O Bundle Identifier já está certo. Depois do primeiro envio ele não pode mais mudar.
8. Ligue o seu iPhone no cabo, escolha-o como destino e rode com **Product > Run**. Se aparecer **Register Device**, clique. Isso registra o aparelho e cria os perfis de assinatura. Aproveite para testar no aparelho de verdade: avisos com a tela bloqueada, câmera, vibração e backup.

A escolha do time altera um arquivo do projeto. Depois dela, vale fazer o commit.

## 3. Registro do app e envio do build

9. No App Store Connect, **Apps > + > New App**. O registro precisa existir antes do envio.
   - Platforms: iOS
   - Name: Coffee Guide
   - Primary Language: Portuguese (Brazil)
   - Bundle ID: `com.henrysilverio.coffeeguide`
   - SKU: `coffeeguide-ios` (é interno e não muda depois)
   - User Access: Full Access

   O Bundle ID só aparece na lista depois de registrado, porque o Xcode cria um perfil genérico e não registra o identificador pelo nome. Registre-o antes em developer.apple.com/account, em **Certificates, Identifiers & Profiles > Identifiers > + > App IDs > App**, com "Explicit", o mesmo texto e nenhuma capability. Depois recarregue a página do App Store Connect. Se o nome já estiver em uso na loja, o site avisa. Uma alternativa de 30 caracteres é "Coffee Guide: receitas de café".
10. No Xcode, crie um certificado de distribuição neste Mac, uma vez só: **Settings > Apple Accounts > (seu time) > Manage Certificates… > + > Apple Distribution**. Sem ele o Xcode assina nos servidores da Apple e, com acento no nome do time, o envio é recusado com "Invalid Signature" (ITMS-90035). Depois, com o seu iPhone ou **Any iOS Device (arm64)** como destino, use **Product > Archive**, na barra de menus do Mac. Se o Xcode oferecer Xcode Cloud ou "Create Git Repository", cancele.
11. Na janela **Organizer**, clique em **Validate App**, que aponta erros antes do envio, e depois em **Distribute App > App Store Connect > Distribute**. Não use "TestFlight Internal Only": esse build não pode ir para a loja. A cada novo envio o número do build precisa subir, e o Xcode faz isso sozinho nessa tela.
12. No App Store Connect, na aba **TestFlight > Build Uploads**, o build passa de Processing a Complete e chega um e-mail. Se aparecer "Missing Compliance", clique em **Manage** e responda que o app não usa criptografia.

## 4. TestFlight: você e sua esposa

13. Teste interno, sem revisão da Apple. Em **Users and Access > People > +**, cadastre sua esposa com a função Marketing ou Developer e acesso ao app. Ela recebe um convite por e-mail, que vale 3 dias, e precisa de uma conta Apple com dois fatores. Depois, no app, em **TestFlight**, clique no **+** ao lado de **Internal Testing**, crie um grupo, marque **Enable automatic distribution** e, em **Invite Testers**, marque você e ela.
14. Teste externo, sem dar a ela acesso à conta. Crie antes um grupo interno só com você. Preencha **Test Information** com a descrição e o e-mail de feedback. Clique no **+** ao lado de **External Testing**, adicione o build e envie para a revisão do TestFlight. Depois convide por e-mail ou por link público.
15. No iPhone de cada um: instale o app TestFlight, abra o e-mail de convite e toque em **View in TestFlight > Accept > Install**. Cada build vale 90 dias.

## 5. Ficha da loja

Os textos estão em `store/app-store.md`.

16. Em **General > App Information**: Subtitle, Category (Food & Drink, com Lifestyle como secundária) e **Content Rights**. Essa pergunta é se o app contém, mostra ou acessa conteúdo de terceiros, e a resposta é uma declaração sua. O que há no app: nenhum texto, foto ou vídeo de terceiros; as receitas estão reescritas, com a fonte citada, e os links abrem no Safari. Se aparecer "Digital Goods and Services in Your Apps", responda No.
17. Em **General > App Information > Age Ratings > Set Up Age Ratings**: o app não tem nada do que o questionário pergunta. Não há receita com álcool, conselho de saúde, navegador interno, conteúdo de usuários, anúncios, conversa nem localização. Responda "none" ou "no" em tudo e, em **Age Categories and Override**, escolha Not Applicable. O resultado esperado é 4+, e AL no Brasil.
18. Em **App Privacy**: cole a Privacy Policy URL, clique em **Get Started**, escolha "No, we do not collect data from this app", depois **Save** e **Publish**.
19. Em **Pricing and Availability**:
    - **Price Schedule > Add Pricing**: Brasil como base, preço grátis, **Confirm**. Tax Category fica como está.
    - **App Availability > Set Up Availability**: para a primeira versão, a sugestão é "Specific Countries or Regions" só com o Brasil. O app está só em português, e a opção de todos os países inclui a China, que pede declarações a mais.
    - A disponibilidade para Mac com Apple silicon e para Apple Vision Pro vem marcada. A sugestão é desmarcar as duas, porque o app não foi testado nelas.
20. Na página da versão, **iOS App 1.0**: arraste as 5 capturas para o maior tamanho de iPhone (6,9 polegadas). Os tamanhos menores a Apple gera sozinha. Preencha Promotional Text, Description, Keywords, Support URL e Copyright, que ainda falta definir. Em **Build**, clique no **+** e escolha o build enviado, de preferência o mesmo que foi testado no TestFlight.
21. Em **App Review Information**: seu nome, e-mail e telefone em formato internacional, começando com +55. Deixe "Sign-in required" desmarcado. Em **Notes**, cole as notas para a revisão.
22. Em **App Store Version Release**, a sugestão é "Manually release this version", para você escolher o dia.

## 6. Envio para a revisão

23. Clique em **Add for Review**. Isso cria um rascunho e ainda não envia nada. Depois clique em **Submit for Review**.
24. A versão passa por Waiting for Review, In Review e Pending Developer Release. A Apple diz revisar metade dos envios em até 24 horas e 90% em até 48 horas. O primeiro envio de uma conta pode demorar mais.
25. Com a aprovação, clique em **Release This Version > Confirm**. Pode levar até 24 horas para o app aparecer na loja.
26. Se vier uma recusa, a mensagem fica em **App Review**, no menu lateral, e a resposta é por lá. Pontos em que este app pode ser questionado:
    - 4.2, app feito de conteúdo web. As notas para a revisão já explicam os avisos, a vibração, a câmera e o uso sem internet.
    - 5.2.1, nomes de marcas e de pessoas. No app eles aparecem só como referência das receitas, com aviso em "Sobre e privacidade".
    - 2.4.1, app de iPhone precisa abrir bem no iPad em modo de compatibilidade. Isso ainda não foi testado.

## Prazos que já existem

- Abril de 2027: as capturas para iPhone Duo passam a ser exigidas, em 1398 x 2034 e 2007 x 2853.
- Os selos de acessibilidade, em **App Accessibility**, são opcionais por enquanto.

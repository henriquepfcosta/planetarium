# Planetarium

O céu ao vivo em duas visões:

- **Céu (imersivo):** o céu visto do chão, guiado pelo GPS, pelo giroscópio e pela bússola do celular. Mostra as estrelas do catálogo Hipparcos (cerca de 118 mil, até a magnitude 12: as visíveis a olho nu de início e as mais fracas ao dar zoom), as 88 constelações com nomes em português e desenhos, a Via Láctea, o Sol, a Lua com a fase e os planetas, sobre uma paisagem com colinas e árvores.
- **Disco 3D (de fora):** o disco com o Polo Norte no centro e o sul na borda, com foto de satélite real, dia e noite projetados com as luzes das cidades, o Sol, a Lua, os planetas, os satélites e o firmamento girando no domo. Câmera livre: girar, inclinar, aproximar e mover.

Nas duas visões aparecem juntos o **céu observado** (posições calculadas por efemérides) e o **modelo do disco** (onde um Sol e uma Lua locais, na altura escolhida, apareceriam do ponto do observador), para comparar no campo.

## Simulação

Toque no relógio para abrir a barra de simulação: tocar/pausar, régua das 24 horas, velocidades, atalhos (nascer e pôr do Sol, meio-dia, meia-noite), simulações prontas (um dia, uma noite, um ano no mesmo horário), rastros do Sol, da Lua e das estrelas, e tela dividida com o Disco 3D e o Imersivo ao mesmo tempo, sincronizados.

## Eclipses, Estrela Polar e anel de horas

- **Eclipses:** o app procura os próximos eclipses do Sol e da Lua a partir das posições calculadas (conferido com o catálogo da NASA para 2026–2027), diz se cada um é visível do seu local e permite simular daqui ou do centro da sombra. Durante a simulação, a Lua cobre o Sol no Imersivo, o céu escurece conforme a cobertura e a sombra aparece no Disco (2D e 3D) e na Terra do Globo, com anéis tracejados marcando a sombra parcial. No Globo aparece também o cone de sombra: o da Lua chegando à Terra no eclipse do Sol e o da Terra alcançando a Lua no eclipse da Lua; nesse caso a Lua fica avermelhada no Imersivo, no Disco e no Globo.
- **Estrela Polar:** marcada no centro do domo do Disco 3D e no céu do Imersivo; abaixo do horizonte, o app mostra quantos graus.
- **Anel de horas (inspirado no mapa de Gleason, 1892):** horas solares em algarismos romanos em volta do disco, girando com o Sol (XII dourado = meio-dia); graus de latitude e longitude na grade e escala de distância ao longo dos meridianos. Estilo de mapa “Gleason 1892” gerado por `tools/gleason.py`.

## Dois modelos: Disco e Globo

- **Modelo** (chave **Disco | Globo** abaixo do ícone de troca, no canto superior direito, ou no menu): escolha entre **Disco** e **Globo**. O ícone de troca leva do céu ao modelo escolhido e de volta. O céu observado é o mesmo nos dois (as mesmas efemérides); o que muda é a estrutura que explica esse céu.
- **Globo:** a vista do Disco 3D vira o **Sistema Solar** — Sol no centro, planetas nas órbitas (elementos orbitais do JPL/NASA), Terra com o eixo inclinado 23,4°, girando e com dia e noite reais no mapa, e a Lua na sua órbita. A vista fica centrada na Terra; toque em qualquer astro (ou use **Centro: Terra · Sol · Lua**) para centralizar nele. Arraste para girar, pinça para aproximar até a Terra e o seu local; o ícone de troca faz a viagem até o chão e de volta. Escala didática (padrão) ou real.
- A Terra é desenhada com a foto de satélite (Blue Marble), iluminação real (dia, crepúsculo, noite com as luzes das cidades) e brilho da atmosfera; sua órbita fica em destaque.
- **Terra detalhada (satélite):** ao aproximar da Terra no Globo, o mapa de base dá lugar a imagens de satélite reais em blocos (EOxCloudless 2024, a partir do Sentinel-2), carregadas conforme o zoom, até o nível das cidades (cerca de 1,5 km de altitude). **Nomes, ruas e fronteiras** vêm de uma camada do OpenStreetMap por cima. Perto da Terra, a câmera gira junto com ela (o chão não escorrega), o norte fica para cima, arrastar move o mapa e a pinça aproxima em proporção à altitude, mostrada no canto. Sem internet, fica o mapa de base. Os dois podem ser desligados no menu, na seção **Globo**.
- **Céu ao fundo do Globo:** estrelas, linhas e nomes das constelações, a faixa da Via Láctea, o centro da galáxia, Andrômeda e a Grande Nuvem de Magalhães, fixos ao fundo (não giram com a Terra). Toque numa estrela para ver a ficha, com a distância em anos-luz das mais brilhantes.
- **Nuvens no Globo:** as nuvens reais formam uma camada um pouco acima da superfície (≈ 50 km, exagerada para dar volume), iluminada pelo Sol e com sombra no chão; somem ao descer perto das cidades. Ligam e desligam em **Nuvens do tempo real**.
- **Planetas e Lua nítidos:** discos com borda definida, faixas de Júpiter e Saturno, anéis que passam na frente e atrás, calota de Marte, Lua com foto e fase vista da câmera.
- **Movimento na galáxia** (cartão Modelo): o Sol avança a cerca de 230 km/s rumo a Cygnus e os planetas o acompanham, deixando um rastro em espiral (velocidade comprimida na escala didática).
- **Lado a lado** (botão abaixo da chave Disco | Globo): abre e fecha a tela dividida Disco + Globo com um toque. A simulação vale para os dois, e o globo se aproxima sozinho da vista certa para cada ação (um dia: a Terra girando; um ano: a órbita; 1 dia/s: Terra e Lua; nascer, meio-dia, pôr e meia-noite: o seu local).
- **Tela dividida** (ficha de simulação): Céu + Disco, Disco + Globo ou Globo + Céu, no mesmo relógio.
- **Comparar Disco × Globo:** Um dia, Estações, Fases da Lua e Eclipse — prepara a tela Disco + Globo, a velocidade e a vista para comparar os dois modelos.

## Satélite no disco plano

- O Disco 3D usa as mesmas imagens de satélite do Globo (EOxCloudless / Sentinel-2), reprojetadas no mapa equidistante do disco, com dia e noite, luzes das cidades e as nuvens reais flutuando acima com sombra. A pinça aproxima até o nível das cidades, ancorada nos dedos; com zoom alto, arrastar move o mapa. **Nomes, ruas e fronteiras** (OpenStreetMap) aparecem a partir do zoom regional.
- Como no mapa do disco, as regiões do sul aparecem esticadas no sentido leste-oeste: é a própria geometria do modelo plano.
- No máximo do zoom, perto do seu local, a pinça desce ao chão (mergulho), que também usa o satélite.
- **Abaixo do horizonte:** estrelas, constelações (tracejadas), Sol e Lua que estão sob o chão aparecem de leve, como marca d'água. Setas pequenas na borda indicam para que lado estão o Sol, a Lua e a Polaris quando estão fora da tela, com a altura quando abaixo do horizonte.
- **Mirante:** ao parar a descida abaixo de 3 km, o app entra no Imersivo completo naquela altura (constelações, signos, desenhos, sensores e câmera), com a cidade em satélite embaixo. O cartão **Mirante** mostra a altura, com **Descer ao chão** e ▲ para voltar a subir.
- No **Imersivo**, com **Paisagem** e **Chão com o mapa** ligados, o chão também é de satélite e dá para olhar para baixo (até 80°). No mergulho, pare na altura que quiser (▲▼ ou pinça) para ver a cidade de cima e arraste para cima para ver as estrelas; o pouso só acontece ao chegar ao chão ou em **Pousar**.
- O Disco 3D passa a ser o padrão; o **Disco 2D** clássico continua disponível (desligue **Disco em 3D** no menu) e na tela dividida. No estilo **Gleason 1892**, o mapa histórico fica na vista do disco inteiro e o satélite entra ao aproximar, no mergulho e no chão do Imersivo.
- Chaves no menu, em **Nos dois modos**: **Satélite com zoom** e **Nomes, ruas e fronteiras**. O atalho **Nuvens** aparece também no Imersivo.

## Criação · Gênesis 1

- Experiência separada (tela inicial e menu → Experiências) que monta, passo a passo, Gênesis 1:1–2:3 sobre a estrutura do disco: águas e abismo, o Espírito pairando, a luz antes dos luminares, tarde e manhã, o firmamento com as águas acima e abaixo, a terra seca e a vegetação, os luminares e as estrelas, sinais para dias, estações e anos, a vida nas águas, no céu e na terra, e o descanso. No fim, abre o Disco 3D ao vivo.
- Dias 1 a 7, avançar/voltar, reprodução automática. Roteiro e textos em `criacao.json`; detalhes em `docs/CRIACAO.md`.
- Camada **Águas acima do firmamento** no Disco 3D (menu, seção do Disco).

## Mergulho: do disco ao chão

- **Ícone do canto superior direito:** troca entre o Imersivo e o Disco 3D com a viagem animada (subida ou descida, cerca de 5 s). Tocando de novo durante a viagem, ela inverte o sentido.
- **Pinça no disco** além do zoom máximo (ou **Descer até meu local**, no menu do disco): a câmera desce pelo domo até o seu local, em 3D (WebGL). Acima do domo você vê o disco e as constelações; sob o domo, o mapa em perspectiva embaixo, o domo com as estrelas em cima e o Sol e a Lua do modelo a 5.000 km.
- Perto do chão, as estrelas, o Sol e a Lua deslizam das posições do domo (modelo) para as posições observadas; o painel lateral mostra a altitude e qual céu está sendo mostrado.
- A descida é um movimento único: a câmera 3D começa exatamente na vista do disco e, perto do chão, a imagem já se torna a do Imersivo, sem corte.
- Abaixo de 2 m você pousa no Imersivo; pinça para fora no Imersivo (ou **Subir até o disco**) faz o caminho inverso. Botões ▲ ▼, **Pousar** e **Disco** no painel lateral.
- Com as nuvens ligadas, a camada de nuvens prevista aparece vista de cima e você atravessa a neblina por volta de 2 km.

## Cidades no mapa

- **Cidades no mapa** (menu, Disco 3D): como num mapa on-line, os nomes aparecem conforme o zoom; primeiro as grandes cidades e capitais do mundo, depois as regionais, com a distância até você quando perto. Funciona no disco e no mergulho, sem nomes sobrepostos.
- Dados: Natural Earth (domínio público), gerados por `tools/cidades-mundo.py`.

## Chão do Imersivo

- **Chão com o mapa** (menu, Céu): o chão usa o mesmo mapa do disco, em perspectiva, com dia e noite, e uma rosa dos ventos pintada no chão. No horizonte aparecem cidades próximas na direção certa, com a distância real.

## Disco seguindo você

- **Seguir minha posição e direção** (menu, Disco 3D, ligado por padrão): ao abrir o disco, ele se aproxima do seu local e gira para que a frente seja para onde você olha no Imersivo; com os sensores ligados, gira junto com o celular. Um leque dourado mostra o seu campo de visão sobre o mapa.
- Arrastar para os lados libera o disco (modo livre); inclinar e aproximar continuam seguindo. Centralizar também desliga o seguir.

## Alinhamento com o céu real

- **Norte verdadeiro:** a bússola do celular aponta para o norte magnético. O app corrige a declinação magnética do seu local com o modelo WMM2025 da NOAA (em Muriaé, cerca de 23° para oeste).
- **Modo alinhado:** com os sensores ligados, o centro da tela é exatamente para onde o celular aponta, com campo de visão próximo ao da câmera.
- **Calibrar pelo céu** (menu, modo Imersivo): abre a câmera com o céu desenhado por cima. Ponha o Sol, a Lua, Vênus ou uma estrela brilhante no centro e toque em Alinhar; com o Sol e a Lua, o app tenta encontrá-los sozinho na imagem. A correção fica salva e pode ser desfeita.
- **Câmera ao fundo:** mostra a imagem da câmera atrás do céu desenhado.

## Observação com a câmera, zodíaco e gravação

- **Câmera ao fundo:** a imagem real da câmera fica atrás do céu desenhado, e as constelações, os desenhos, as estrelas e os nomes aparecem mesmo de dia, como um "raio X" do céu.
- **Zodíaco e eclíptica:** o caminho do Sol entre as estrelas, com os 12 signos (setores de 30° a partir do equinócio). As fichas do Sol, da Lua e dos planetas mostram o signo em que estão.
- **Caminho do Sol e da Lua:** a trajetória do dia no céu, com as horas marcadas.
- **Gravar vídeo** (menu, seção Tela): grava a câmera, o céu e a simulação sem os menus, com local, data e hora no canto; no fim, salve ou compartilhe (MP4 no iPhone). Grava também a sua voz pelo microfone (o navegador pede permissão na primeira vez); sem permissão, grava sem áudio. Um 🎙 na barra vermelha indica que o áudio está sendo gravado.

## Tempo e nuvens

- **Nuvens do tempo real:** no Imersivo, nuvens desenhadas conforme a cobertura prevista para o local e a hora simulada, andando com o vento (dados Open-Meteo, CC BY 4.0). O formato das nuvens é ilustrativo; a quantidade, a altura (baixas, médias, altas) e o vento vêm da previsão.
- **Previsão do tempo:** condições na hora simulada, nuvens das próximas 48 horas e as próximas noites boas para observar.

## Teste da curvatura e Disco 3D

- **Teste da curvatura** (menu): abre uma barra sobre o mapa e o disco passa para 3D enquanto ela estiver aberta. Mexendo no controle, a forma muda ao vivo:
  - **Disco plano:** o disco do mapa de Gleason (1892) em 3D, com espessura e muralha de gelo.
  - **Globo:** forma fixa, com a curvatura medida de 1° a cada 111,2 km (Eratóstenes, al-Biruni, expedições do século XVIII, Arco de Struve, GPS) e raio de 6.371 km.
- Não há ajuste: a tabela compara o que cada modelo prevê com o que se observa.
- O céu não se mexe ao deformar o chão: no disco, o domo e as estrelas ficam no lugar; no modo globo, o céu fica ao fundo.
- **Detalhes** mostra o perfil em corte e, para várias cidades, a altura observada e a prevista dos polos celestes, com **Melhor ajuste**.
- **Disco em 3D (forma e muralha)** (menu, Disco 3D) mantém o disco em 3D com espessura de rocha e muralha de gelo mesmo com a barra fechada. Espessura e muralha são ilustrativas.

## Nuvens no disco, tempo no topo e cartão de simulação

- Com **Nuvens do tempo real** ligado, o Disco 3D (plano ou em 3D) mostra as nuvens do mundo inteiro, a partir de uma grade de previsões Open-Meteo (a cada 15° de latitude e 20° de longitude), escurecidas no lado da noite; mudam com a hora simulada. As nuvens flutuam um pouco acima do disco e projetam sombra no chão, do lado oposto ao Sol.
- Atalho **Nuvens** no canto esquerdo, abaixo do local (no Globo, abaixo de **Centro**): liga e desliga as nuvens com um toque, no Disco e no Globo.
- Na tela dividida, as chaves **Disco | Globo** e o botão lado a lado sobem para o topo, sem cobrir o mapa.
- No topo, abaixo da fase da Lua, aparece o tempo do seu local (ícone, temperatura, condição) e se as nuvens estão ligadas (✓) ou desligadas (✕); toque para abrir a previsão.
- **Mini player** no rodapé: ▶/⏸, relógio, velocidade atual (toque para trocar) e o botão **Simular**, que abre a ficha de simulação (tempo, velocidade, ir para, simular, ver, situação). Escolher uma ação fecha a ficha e a simulação roda à vista. Na primeira vez, um aviso mostra onde simular.
- O anel de horas aparece também no disco em 3D.

## Marés

- **Marés** (menu, nos dois modos): calcula a maré astronômica de equilíbrio pelas posições reais da Lua e do Sol. No Disco (2D e 3D) e na Terra do Globo, o oceano fica azul onde a água se acumula (maré alta) e cor de areia onde baixa, com as duas regiões de maré alta marcadas: sob a Lua e do lado oposto.
- **Tábua de marés:** curva das 24 horas no seu local, horários de maré alta e baixa, aviso de sizígia (marés vivas) e quadratura (marés mortas) e o botão Simular o dia.
- É o ritmo teórico; no litoral real a altura é maior e os horários atrasam algumas horas conforme o porto.

## Menu e tela

- O Sol e a Lua do modelo aparecem como marcas coral discretas no imersivo; toque no Sol ou na Lua para ver a linha até a marca e a diferença em graus.
- O menu de camadas abre como uma lista na lateral esquerda, com uma chave liga/desliga em cada item; no Disco 3D o disco se desloca para a direita enquanto o menu está aberto.
- **Tela deitada:** a barra de simulação e as fichas (eclipses, marés, data, local) passam para uma coluna à direita e o disco se desloca para o lado, sem cobrir o mapa.
- **Lua no topo:** ícone maior com a fase escrita ao lado (por exemplo, "Lua cheia · 100%"); toque para ver as próximas fases.
- **Tela deitada:** gire o celular (ou use o item do menu) para ver em paisagem. No Android o app trava a tela deitada em tela cheia; no iPhone basta girar com o bloqueio de rotação desligado.

## Satélites e aviões

- **Satélites:** começam desligados; os dados só são baixados quando você liga a camada. Órbitas do CelesTrak (estações espaciais, os mais brilhantes e, opcionalmente, Starlink), calculadas no próprio aparelho com SGP4. O app busca os dados direto no CelesTrak (ou em `dados/tle-<grupo>.txt`, se existir no site).
- **Aviões:** posições ao vivo de radar ADS-B num raio de cerca de 460 km do observador, tentando adsb.fi, adsb.lol, airplanes.live e OpenSky, nesta ordem. Se todos bloquearem o acesso pelo navegador, publique `tools/proxy-avioes.js` como Cloudflare Worker (gratuito) e cole o endereço no app em Local e modelo > Radar de aviões.

## Local

Ao abrir, o app usa o GPS (se a permissão já foi dada) e mostra o nome da cidade. A busca encontra qualquer cidade: os 5.570 municípios do Brasil funcionam offline, e o resto do mundo vem do serviço gratuito de geocodificação do Open-Meteo. O nome do local fora do Brasil vem do OpenStreetMap (Nominatim).

## Rodar

É um site estático, sem build. Sirva a pasta por HTTPS (exigido para GPS e sensores):

- **GitHub Pages:** Settings → Pages → Branch `main` / pasta raiz.
- **Vercel / Netlify:** importe o repositório, sem configuração.
- **Local:** `python3 -m http.server` e abra `http://localhost:8000`.

No celular, use "Adicionar à tela inicial" para abrir como app (PWA, funciona offline depois da primeira visita).

## Realidade aumentada

Botão **Câmera RA** (abaixo de "Lado a lado"), no Disco 3D e no Globo:

- **Câmera RA** (iPhone e Android): a câmera abre ao fundo e o modelo fica "parado" na sala, seguindo os sensores de orientação (a câmera virtual do modelo gira junto com o celular, então nada é cortado nas bordas). O zoom até as cidades com imagem de satélite e o **Centro** (Terra, Sol, Lua) do Globo continuam disponíveis. Pinça para aproximar e entrar no sistema, arrastar para girar e tocar nos astros funcionam como antes. **Centralizar** põe o modelo de novo na sua frente. A gravação de tela grava a câmera com o modelo.
- **Pôr na mesa** (Android, Chrome com ARCore): realidade aumentada completa (WebXR). Aponte para a mesa ou o chão, toque para colocar e ande em volta; − / + mudam o tamanho e ↻ gira.
- **Ver na sua mesa** (iPhone, Safari): o app monta o modelo do momento e abre no visualizador de RA da Apple (AR Quick Look), pousado na mesa:
  - **Disco:** o mesmo enquadramento do Disco 3D: mapa com o dia e a noite, anel das horas (I–XII), cerca de 200 cidades com nome, "Você" no seu local, o domo com as estrelas, as linhas e os nomes das constelações, o Sol e a Lua na altura do modelo.
  - **Globo:** segue o **Centro** escolhido no app: *Terra* (Terra grande com o dia e a noite, o eixo inclinado, o seu local, a Lua e a direção do Sol), *Lua* (a mesma cena centrada na Lua) ou *Sol* (o Sistema Solar com as posições de hoje).

A cena 3D fica em `ra/ra.js` (three.js r165, em `lib/three/`, licença MIT; versão escolhida por funcionar no Safari do iOS 15 em diante), carregada só quando a RA é usada. No iPhone, a RA completa dentro da página não é liberada pelo Safari; por isso a mesa usa o AR Quick Look.

## Página de apresentação, cadastro e visitas

- **`index.html`** é a página de apresentação (o que o link da bio abre): recursos, como adicionar à tela de início e o formulário opcional de novidades (nome + e-mail, com consentimento). O app em si fica em **`app.html`**; quem já tem o app na tela de início continua abrindo direto o app.
- **`privacidade.html`**: política de privacidade (LGPD).
- **`config.js`**: endereço do formulário (Google Planilhas via Apps Script) e código do contador de visitas GoatCounter (sem cookies). Vazio = desligado. Passo a passo em `docs/FORMULARIO.md`; o script da planilha está em `tools/formulario.gs`.
- No app, menu **Experiências → Novidades por e-mail** leva ao formulário.
- **Instagram no app:** menu Experiências → Siga no Instagram, e um convite discreto que aparece uma única vez, na 3ª vez que a pessoa abre o app (depois de 45 s, nunca durante gravação, Criação ou com uma janela aberta).
- **Apoie o projeto** (`index.html#apoie`; no app, menu Experiências → Apoie o projeto abre uma janela própria, sem sair do app): chave Pix, botão de copiar o "Pix copia e cola" e QR Code (`apresentacao/pix-qrcode.svg`), gerados por `tools/pix_qrcode.py` sem bibliotecas externas: `python3 tools/pix_qrcode.py CHAVE NOME CIDADE apresentacao/pix-qrcode.svg`.

## Céu noturno realista

- **Mais estrelas:** as estrelas são desenhadas em WebGL como pontos suaves, com a cor de cada uma (índice B−V) e cintilação nas mais brilhantes. Perto do horizonte as fracas somem, como no céu real. Ao dar zoom aparecem estrelas cada vez mais fracas: `estrelas-8.json` (magnitude 6 a 8, carregado logo no início) e `estrelas-12.json` (8 a 12, carregado só no zoom).
- **Via Láctea de foto:** um mapa fotográfico do céu inteiro (sem as estrelas, que vêm do catálogo), na posição certa entre as estrelas. Fica mais forte no céu escuro e quase some na cidade; perto do horizonte enfraquece.
- **Paisagem de foto** (menu, Céu; ligada por padrão): um campo com árvores, em foto 360°. De dia aparece com as cores da foto; no crepúsculo escurece e à noite vira silhueta, um pouco iluminada pela Lua. Com "Chão com o mapa", a foto cobre só o horizonte e o mapa de satélite continua por baixo. No Mirante (acima de 50 m) a paisagem some, como antes.
- **Céu noturno** (menu, Céu): escuro, rural, subúrbio ou cidade. Muda a magnitude limite (7,3 · 6,7 · 5,8 · 4,8), a cor do céu à noite (na cidade, o brilho alaranjado no horizonte) e a força da Via Láctea. Fica salvo no aparelho.

## Dados e créditos

- Estrelas, constelações, Via Láctea e elementos orbitais: [d3-celestial](https://github.com/ofrohn/d3-celestial) de Olaf Frohn (licença BSD-3), com base no catálogo Hipparcos e nos elementos keplerianos aproximados do JPL.
- Mapa estilizado (`terra/mapa.jpg`): gerado por `tools/mapa.py` a partir da NASA Blue Marble, da máscara de água e do relevo (topografia) do repositório three-globe, com sombreamento de relevo, oceano limpo e borda de gelo.
- Foto da Terra e luzes noturnas: NASA Blue Marble e Black Marble (domínio público), reprojetadas para o disco (`terra/`). Arquivos de origem obtidos do repositório [three-globe](https://github.com/vasturiano/three-globe).
- Foto da Lua: textura lunar dos exemplos do [three.js](https://github.com/mrdoob/three.js) (MIT), reprojetada para a face visível (`terra/lua.webp`).
- Cálculo de órbitas: [satellite.js](https://github.com/shashwatak/satellite-js) (MIT), em `lib/`. Dados orbitais: [CelesTrak](https://celestrak.org).
- Aviões: [adsb.fi](https://adsb.fi), [adsb.lol](https://adsb.lol), [airplanes.live](https://airplanes.live) e [OpenSky Network](https://opensky-network.org).
- Desenhos das constelações: ilustrações de Johan Meuris, do projeto [Stellarium sky cultures](https://github.com/Stellarium/stellarium-skycultures) (cultura ocidental), sob a [Free Art License](https://artlibre.org/licence/lal/en/). Os dados de âncoras são CC BY-SA.
- Municípios do Brasil: [kelvins/municipios-brasileiros](https://github.com/kelvins/municipios-brasileiros) (MIT).
- Imagens de satélite do Globo: [EOxCloudless 2024](https://cloudless.eox.at) por EOX IT Services GmbH (contém dados modificados do Copernicus Sentinel 2024). Nomes, ruas e fronteiras: camada Overlay da EOX com dados © [OpenStreetMap](https://www.openstreetmap.org/copyright). Carregadas direto do servidor da EOX, sem chave; não são guardadas para uso offline.
- Distâncias das estrelas: valores aproximados do catálogo Hipparcos/Gaia, arredondados.
- Sol: algoritmo da NOAA. Lua: método simplificado de Paul Schlyter.
- `sky.json` é gerado a partir de `d3-celestial/data` (estrelas até magnitude 6).
- Via Láctea (`ceu/via-lactea.jpg`): textura "Stars + Milky Way" do [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0, baseada em imagens do ESO/NASA), com as estrelas retiradas e reprojetada para coordenadas equatoriais (`tools/via_lactea.py`).
- Paisagem (`ceu/paisagem-campo.webp`): HDRI "Spruit Sunrise" de Greg Zaal, [Poly Haven](https://polyhaven.com/a/spruit_sunrise) (CC0), com o céu recortado e as torres de energia trocadas por árvores do mesmo campo (`tools/paisagem_foto.py`).
- `estrelas-8.json` e `estrelas-12.json` vêm de `d3-celestial/data/stars.14.json` (Hipparcos), em registros de 8 bytes: vetor unitário (3 × int16), magnitude ((m − 1,5) × 10, int8) e B−V (× 50, int8), gravados em base64 (gerados por `tools/estrelas_bin.py`).

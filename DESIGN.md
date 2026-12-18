# Design — Portfólio João Arthur

**Para quem e para quê:** recrutador de estágio e cliente de software chegam por link de currículo, LinkedIn ou GitHub e precisam abrir um projeto (daí, currículo ou contato).
**Ideia em uma frase:** o recrutador escolhe por onde começar, como quem joga uma mão de cartas; cada carta é um projeto real e a ilustração diz o que ele faz.
**Assinatura:** a carta jogada no centro do círculo, que muda a cor da mesa. O resto fica quieto em volta dela.

Os valores abaixo vivem em `src/styles/tokens.css`. Mudou aqui, muda lá.

## Referências

| Referência | O que aproveitar | O que ignorar |
|---|---|---|
| Protótipo `?variant=F`, aprovado em 13/12/2026 | Tudo: posições, molas, arrasto, círculo, estouro, folha holográfica | A barra de alternância de variantes |
| Site anterior | Fatos e textos dos projetos | Latão, tabuleiro, etiqueta em mono acima do título |

## Tipografia

Grenze Gotisch só nos títulos; Grenze em todo o resto.

| Papel | Família e peso | Celular | Desktop | Altura de linha | Espaço entre letras |
|---|---|---|---|---|---|
| Título principal | Grenze Gotisch 600 | 54px | clamp(60px, 7.4vw, 112px) | 0.82 | -0.01em |
| Título de seção | Grenze Gotisch 600 | 44px | 72px | 0.9 | -0.01em |
| Frase de destaque | Grenze 500 | 20px | clamp(26px, 2.3vw, 34px) | 1.2 | 0 |
| Texto | Grenze 400 | 19px | 22px | 1.4 | 0 |
| Link | Grenze 500 | 19px | 22px | 1.2 | 0 |
| Botão | Grenze 600 | 19px | 22px | 1.2 | 0 |
| Legenda e dado | Grenze 500 | 17px | 18px | 1.2 | 0 |
| Subtítulo do topo | Grenze 400 | 18px | 22px | 1.25 | 0 |
| Nome na carta | Grenze 600 | 25px | 25px | 1 | 0 |
| Tecnologias na carta | Grenze 500 | 16.5px | 16.5px | 1.15 | 0 |
| Nome do projeto | Grenze Gotisch 600 | 40px | clamp(44px, 4.4vw, 64px) | 0.95 | -0.01em |
| Nome do serviço | Grenze Gotisch 600 | 32px | clamp(40px, 3.6vw, 52px) | 0.95 | -0.01em |
| Nome da tecnologia | Grenze 600 | 17px | 25px | 1.2 | 0 |
| Índice da carta de figura (J) | Grenze Gotisch 600 | 12% da largura da carta (34px) | 12% da largura da carta (46px) | 1 | 0 |

Na carta, o tamanho vale para a carta cheia (230x322); o texto escala junto com ela. Na carta aberta (Projetos), cada papel vale pelo próprio tamanho, sem escala.

## Cor, por função

| Função | Valor | Onde pode aparecer |
|---|---|---|
| Fundo (a mesa) | #101d4a | Página inteira, inclusive a seção Projetos |
| Texto | #ffffff | Todo texto sobre a mesa e sobre a carta |
| Texto secundário | não há outro tom | A diferença vem de tamanho e peso |
| Texto sobre o destaque | #101d4a | No botão e nas peças da janela (lead, balão) |
| Destaque | cor forte da carta em foco; #ffd25f sem carta | No botão, no círculo, nas peças da janela da carta aberta e no serviço escolhido |
| Dentro da janela | fundo #101d4a; peças na cor forte da carta com texto #101d4a, ou brancas com texto #101d4a; demais textos brancos; as etapas do funil são faixas de altura inteira em branco a 8% (`--lane-bg`), 12px entre elas | Só na janela da carta aberta |
| Peça apagada na janela (pergunta não escolhida, nó do grafo, núcleo fora do ar) | branco a 8% (`--lane-bg`) com texto branco; acesa: cor forte com texto #101d4a | Janelas da Pesquisa |
| Linha na janela (ligação do grafo, anel do núcleo) | branco a 30% (`--line-idle`); acesa: cor forte | Janelas da Pesquisa |
| Serviço (linha da lista) | fechado: branco a 8% (`--lane-bg`) com texto branco; escolhido: cor forte da primeira carta que ele levanta, com texto #101d4a; com o mouse em cima de um fechado: branco com texto #101d4a | Lista de Serviços |
| Tecnologia (carta da Stack) | em repouso: moldura da área com texto branco; puxada: cor forte da área com texto #101d4a; com o mouse em cima de uma não puxada: branco com texto #101d4a. Áreas: interface usa as cores de chess; operação, bot; servidor, crm; IA, ic | Colunas da Stack |
| Sobre (carta de figura) | foto na cor natural, sem filtro, tinta, mistura nem opacidade, com o fundo dela mesma; a cor fica só na moldura de cada face (crm em "O que procuro", chess em "Quem sou"), na aba do índice (mesma cor da moldura, com J e naipe em #ffffff: branco em crm 4,5 e em chess 5,7 ou mais) e no botão (cor forte da face da frente) | Carta de Sobre |
| Postal (Rodapé) | fundo na moldura do assunto escolhido (crm em "Vaga de estágio", lps em "Sistema ou site", ic em "Pesquisa em IA"); todo texto e o carimbo em #ffffff, linhas em branco a 30% (`--line-idle`); botão na cor forte da mesma carta com texto #101d4a. Contraste medido do branco na moldura: crm 4,52, lps 4,83, ic 5,81; do #101d4a no botão: crm 8,94, lps 12,66, ic 10,39 | Postal do Rodapé |
| Luz da mesa sem carta | #24508f | Só no brilho atrás do círculo |
| Erro e sucesso | não se aplica | O site não tem formulário |

Cores das seis cartas:

| Carta | Moldura | Forte | Luz |
|---|---|---|---|
| crm | #c35526 | #ffb054 | #e8652d |
| bot | #0a847c | #4fe0c8 | #0b938a |
| chess | #3558e0 | #a9c4ff | #3558e0 |
| lps | #1f78ad | #ffe27a | #1f78ad |
| ic | #7a3fe0 | #d9c6ff | #7a3fe0 |
| llm | #1b8668 | #ff9b6b | #1d8f6f |

A luz é o brilho da mesa atrás do círculo; mantém as cores do protótipo. Só a moldura foi escurecida.

As molduras de crm, bot e llm são mais escuras que as do protótipo de propósito: o branco nelas dava 3,32, 3,78 e 4,03; agora dá 4,5 ou mais.

Contraste de texto conferido: mínimo 4.5:1. Branco na mesa 16,20. Texto #101d4a nos botões, de 7,83 a 12,66.

## Grade e espaço

- Largura máxima, colunas e intervalo: o topo ocupa a tela inteira (100svh, mínimo 620px). As outras seções têm no máximo 1200px. Margem lateral 20px no celular e 56px no desktop. Ponto de quebra 800px.
- Escala de espaçamento (só estes valores): 8, 12, 20, 24, 32, 56, 96. Dentro da carta valem as medidas dela: padding 10, arte com 206px de altura.
- Carta aberta (um projeto, na seção Projetos): largura até 1200px, altura mínima 600px no desktop, moldura de 12px em volta da janela, raio 12 (janela raio 5, como a arte). Duas colunas 5fr/7fr a partir de 800px, uma coluna abaixo (cabeçalho, janela, fatos, rodapé). Espaço interno do texto 32px no desktop, 20px no celular. Distância entre cartas 56px (desktop), 32px (celular). Janela de imagem no celular com 300px de altura. Pilha: a carta de índice i gruda em `top: calc(88px + i * 12px)`, só com 1100px de largura, 720px de altura e sem movimento reduzido; nesse modo todas têm 600px de altura (`--stack-h`) e, depois da última, a pilha fica presa por mais 96px de rolagem antes de sair.
- Seção de cartas depois de outra: sem espaço em cima; os 96px (56px no celular) de baixo da anterior já separam as duas. A âncora dela para em 88px.
- Janela do grafo (Pesquisa): de cima para baixo, perguntas (mínimo 44px, 8px entre elas), grafo, resposta com a fonte, nota; 12px entre os blocos. Grafo com altura mínima de 240px no celular, onde avança 8px de cada lado sobre o espaço interno, e 220px no desktop, onde cresce até encher a janela. Nenhum nó a menos de 4px de outro. Nó: espaço interno 8px 12px, raio total. Linha de 2px; acesa, 3px. Trocar de pergunta não muda a altura da janela.
- Janela dos núcleos (Serviço de IA): duas colunas em qualquer largura, 32px entre elas. Núcleo redondo de até 220px, com anel de 2px a 12px dele (8px no celular); o nome usa o papel Frase de destaque e o estado, Legenda. A peça "Pergunta" (44px) fica em cima do núcleo que responde, a 24px dele, sem tocar o anel.
- Serviços (a mão que responde): usa a casca `.deck`, sem carta aberta e sem círculo. A partir de 800px, duas colunas com 32px entre elas: título, lista e legenda à esquerda, cartas à direita, começando na altura do título. Abaixo de 800px, uma coluna: título, lista, legenda, cartas.
- Lista de Serviços: quatro linhas com 8px entre elas, sem raio e sem borda. Espaço interno 12px (celular) e 20px 24px (desktop). A frase abre embaixo do nome, a 8px, no papel Frase de destaque, sempre com lugar para duas linhas: trocar de serviço não muda a altura da lista. O nome do serviço cabe em uma linha de 360px para cima.
- Mão de Serviços: quatro cartas (crm, bot, chess, lps), as mesmas do topo. As que provam o serviço sobem e ficam retas, centralizadas, lado a lado, com 24px entre elas (12px no celular), na maior escala em que cabem duas, até a carta cheia. As outras ficam embaixo, a 24px (12px no celular), em 60% dessa escala, em leque: passo de 80% da largura, 4° por carta, arco de 6px (2.5px no celular); com as quatro na mão, o passo encolhe até o leque caber na coluna. No celular, as cartas ficam a 32px da legenda. Com o mouse em cima, a carta da mão sobe 12px. Nenhuma carta sai da coluna.
- Que carta prova o quê: sistemas sob medida, crm e chess; landing pages, lps; automação de WhatsApp, bot; integrações e APIs, crm e bot. Carta em cima abre o projeto; carta na mão escolhe o primeiro serviço que ela prova.
- Stack (paciência): casca `.deck`, título, legenda, colunas. Quatro colunas com 24px entre elas a partir de 1280px (abaixo disso "Grafos de conhecimento" não cabe na faixa). Abaixo disso, duas pilhas lado a lado (interface e operação; servidor e IA), com 12px entre elas no celular e 24px a partir de 800px, e 32px entre uma área e a de baixo. A ordem é sempre interface, operação, servidor, IA. A legenda fica a 20px do título e a 32px das colunas.
- Coluna da Stack: símbolo da área (28px) e nome dela no papel Frase de destaque, a 8px um do outro; cartas a 12px do nome. Carta com raio 12 e contorno de 2px na cor da mesa. Faixa do nome com 44px (celular) e 56px (a partir de 800px), espaço interno lateral 12px e 20px; o corpo aberto tem 144px, com 12px livres embaixo. Cada carta avança 12px por baixo da seguinte. Há sempre uma carta aberta por coluna, no começo a última: abrir outra fecha a anterior, e a altura da coluna não muda. Só uma carta na mesa inteira fica puxada: 8px para a direita no celular, 12px a partir de 800px, girada 2°; no começo, a de PostgreSQL.
- Corpo da carta aberta: os projetos que usam a tecnologia, um link de 44px por linha (no máximo três); sem projeto no site, o símbolo da área com 96px. Nada diz mais do que as cartas dos projetos já dizem.
- Ordem das cartas: interface: Tailwind CSS, styled-components, TypeScript, React; operação: Backups B2, Netlify, GitHub Actions, Git, Docker; servidor: Java, NestJS, Prisma, FastAPI, Python, Node.js, PostgreSQL; IA: Grafos de conhecimento, LLMs, RAG. No celular, o nome comprido pode ocupar duas linhas dentro da faixa.
- Sobre (carta de figura): casca `.deck`, com os espaços padrão (96px embaixo, 56px no celular; sem espaço em cima depois da Stack; âncora em 88px). Título, depois a carta e o texto: uma coluna no celular (carta, legenda "Gire a carta." a 20px dela, texto a 32px), duas a partir de 800px (carta de 380px, 56px de intervalo, texto à direita com no máximo 640px, centrados na vertical). Carta de 280px de largura no celular e 380px no desktop, proporção 380:532 (a da carta cheia), raio 12, moldura de 10px, arte com raio 5. A foto é uma só, inteira e sempre de pé: quadrada, com 142,3% da largura da arte (a altura exata dela), a -12,2% da esquerda, com o rosto no meio e fora da aba. A carta tem duas faces com a mesma foto, que mudam só a cor da moldura e o naipe; ela vira como uma página, no eixo vertical, com perspectiva de 1200px. Aba do índice: a moldura avança sobre a arte no canto de cima à esquerda, só do tamanho do índice (espaço de 8px em volta do J, 12% da carta, e do naipe, 7% da carta, a 1% um do outro), com raio 5 no canto interno e nos dois cantos da arte que encostam nela. O texto da frente e o de trás ficam empilhados na mesma célula: trocar de lado não muda a altura da seção. Título do lado no papel Nome do projeto; linhas no papel Texto, 12px entre elas, 20px abaixo do título. Saídas sempre à vista, 32px abaixo do texto: o botão `.btn` (currículo) e os links LinkedIn, GitHub e Instagram sublinhados, no papel Link, todos com 44px de alvo; 12px e 24px entre eles. A carta inteira é o botão, com 44px ou mais. Arrasto horizontal de mais de 40px vira; a virada acompanha o dedo a 0,35° por px e a carta volta ao lugar ao soltar. Começa com "O que procuro" na frente.
- Rodapé (cartão-postal): casca `.deck`, com os espaços padrão (sem espaço em cima depois de Sobre, 96px embaixo e 56px no celular, âncora em 88px). Ordem no celular: título, cartela, postal, assinatura (32px entre título, cartela e postal; 56px antes da assinatura). Cartela: três botões de assunto, cada um com um selo e o rótulo embaixo (12px entre eles, 12px entre colunas; a partir de 800px o rótulo fica ao lado do selo, no papel Frase de destaque); a partir de 1280px a cartela vira uma coluna de 260px à direita do postal, com 56px de intervalo e 24px entre os botões (abaixo disso o e-mail não cabe numa linha no postal). Selo: proporção 3:4, 72px na cartela e 96px a partir de 800px; no postal, 96px no celular e 148px a partir de 800px; papel branco de 8px em volta da arte, borda picotada (furos de raio 3px a cada 10px); o lugar de onde o selo saiu fica tracejado, com linha de 2px em `--line-idle`. Selo da vaga: o J ocupa 76% da largura da arte (Grenze Gotisch 600, altura de linha 1) e o naipe tem 7/12 do tamanho do J, a 1% dele, como no índice da carta de Sobre. Postal: raio 12, sombra da carta, espaço interno 20px no celular e 32px a partir de 800px. Celular: o endereço (nome, cidade, telefone, e-mail; linhas de 2px em `--line-idle`, 8px acima e abaixo do texto) à esquerda e o selo à direita em cima; depois uma linha de 2px com 32px de folga, a mensagem, a 32px dela o botão `.btn` na largura toda e, a 12px dele, o link sublinhado. A partir de 800px: duas colunas 7fr/5fr; à esquerda a mensagem e, a 32px dela, o botão e o link lado a lado (24px entre eles); à direita o endereço e o selo embaixo, com 32px entre eles e uma linha vertical de 2px em `--line-idle` com 32px de folga; o e-mail do endereço cabe numa linha. Mensagem no papel Nome do projeto, com o trecho do assunto sublinhado (2px); as três mensagens ficam na mesma célula, então trocar de assunto não muda a altura. Carimbo: 72px (celular, sobre o selo, para não cobrir o endereço) e 112px (a partir de 800px, no canto do selo), girado -12°, em branco. Sem arrasto: clique e teclado bastam.
- Raio e borda: carta com raio 12; arte da carta com raio 5. Botão sem raio e sem borda.
- Botão: existe em um lugar só, `.btn` em `src/styles/ui.css`. Título de seção também: `.heading`.
- Sombra (onde existe; no resto, não há): na carta, `drop-shadow(0 10px 14px rgb(4 8 30 / 0.5))`; na carta aberta, só quando empilhada, `0 -8px 24px rgb(4 8 30 / 0.45)`, para separar da carta de baixo.
- Onde a grade é quebrada de propósito: a mão de cartas em leque, cortada pela borda de baixo no desktop.

## Movimento

| O que se move | Duração | Curva |
|---|---|---|
| Cartas (mão, mesa, levantar) | mola, rigidez 170, amortecimento 21 | mola |
| Entrada em leque | 90ms entre cartas | mola |
| Texto da carta jogada | 450ms (atraso de 250ms) | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Giro do círculo | 1100ms | cubic-bezier(0.3, 0, 0.1, 1) |
| Luz e cor da mesa | 600ms | linear |
| Estouro de pontos | 950ms (atraso de 180ms) | cubic-bezier(0.1, 0.7, 0.2, 1) |
| Inclinação da carta | 160ms | ease-out |
| Folha holográfica | 250ms | linear |
| Menu aparece | 200ms | ease |
| Pilha de cartas abertas | presa à rolagem, sem duração | sticky |
| Lead mudando de etapa | mola, rigidez 170, amortecimento 21 | mola |
| Balões da conversa entrando | 450ms, 140ms entre eles | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Caminho aceso no grafo | 450ms, 140ms entre trechos | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Resposta do grafo aparecendo | 450ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Peça "Pergunta" trocando de núcleo | mola, rigidez 170, amortecimento 21 | mola |
| Cor de nó, pergunta e núcleo | 250ms | linear |
| Cartas de Serviços (subir, descer, levantar) | mola, rigidez 170, amortecimento 21 | mola |
| Frase do serviço abrindo e fechando | 450ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Cor da linha do serviço | 250ms | linear |
| Cartas da Stack (dar as cartas, abrir, puxar) | mola, rigidez 170, amortecimento 21; ao entrar na tela, as cartas saem do alto da coluna para o lugar, 90ms entre elas | mola |
| Cor da carta da Stack | 250ms | linear |
| Virada da carta de Sobre (clicar, teclado ou arrasto) | mola, rigidez 170, amortecimento 21 | mola |
| Texto de Sobre trocando | sai em 250ms; entra em 450ms (atraso de 250ms) | linear na saída; cubic-bezier(0.2, 0.7, 0.2, 1) na entrada |
| Selo trocando de lugar (cartela e postal) | mola, rigidez 170, amortecimento 21 | mola |
| Carimbo caindo no selo | 250ms (atraso de 200ms), de escala 1,4 para 1, girado -12°, opacidade de 0 a 1 | linear |
| Cor do postal | 250ms | linear |
| Mensagem se escrevendo | 22ms por letra, atraso de 450ms; o texto ainda não escrito fica invisível mas ocupa o lugar | uma letra por vez |

O que não está na tabela fica parado. Com `prefers-reduced-motion`, tudo fica parado: as cartas já nascem postas, a primeira já jogada, sem inclinação e sem estouro; as cartas abertas ficam em fluxo normal, sem pilha, a conversa já aparece inteira e, na Pesquisa, caminho, resposta e peça trocam sem animação; em Serviços, as cartas do primeiro serviço já nascem em cima e tudo troca na hora; na Stack, as cartas já nascem no lugar e trocam na hora; em Sobre, a carta vira e o texto troca na hora, sem acompanhar o dedo no arrasto; no Rodapé, o selo muda de lugar e o carimbo aparece na hora, a mensagem já aparece inteira e a cor do postal troca sem animação.

## Fica de fora

| Em vez de | Use |
|---|---|
| três cards iguais com ícone em caixinha | a informação na forma que ela tem: tabela, lista, foto, sequência |
| selo em pílula ou etiqueta acima do título | o título dizendo aquilo |
| texto em gradiente | peso, tamanho ou a cor de destaque |
| sombra em tudo, card dentro de card | espaço e alinhamento para separar |
| faixa colorida só de um lado do card | hierarquia no texto |
| numeração 01/02/03 sem ordem real | títulos que se sustentam sozinhos |
| números enormes de "resultado" | fato verificável, ou nada |
| frase que serve a qualquer pessoa | fato que só este portfólio pode dizer |
| página de leitura longa | pouco texto; a carta e uma frase |
| marca-texto amarelo | peso, tamanho ou a cor de destaque |
| rosa com vinho | as cores da tabela acima |
| latão #c9a35c | a cor forte da carta em foco |
| texto cinza | branco, com a diferença vinda de tamanho e peso |

## Decisões

| Data | Decisão | Motivo |
|---|---|---|
| 13/12/2026 | Pouco texto e interação no centro | O recrutador decide em segundos |
| 13/12/2026 | Textos brancos como o nome | Um só tom de texto; contraste 16,20 na mesa |
| 13/12/2026 | Clicar na carta da mesa equivale ao botão | Quem toca na carta espera abrir o projeto |
| 13/12/2026 | Arrasto aprovado; não mexer | O dono aprovou o comportamento |
| 13/12/2026 | Molduras de crm, bot e llm escurecidas | Branco abaixo de 4,5 de contraste |
| 13/12/2026 | Círculo com 30% de opacidade; no celular, mais fraco atrás da frase | O traço e as bolinhas derrubavam o contraste da frase para 3,72; agora o pior caso é 4,62 |
| 13/12/2026 | Cada carta abre o próprio projeto | Aprovado pelo dono com o topo |
| 13/12/2026 | Troca de idioma em um botão só, com o nome do outro idioma | Aprovado pelo dono com o topo |
| 13/12/2026 | Projeto é carta aberta e empilha ao rolar | Aprovado pelo dono com a seção Projetos |
| 13/12/2026 | Funil do CRM se mexe de verdade, com dados de exemplo | Aprovado pelo dono com a seção Projetos |
| 13/12/2026 | Foto da landing page trocada pela do site que está no ar | Aprovado pelo dono com a seção Projetos |
| 13/12/2026 | Botão para o código do Chess Admin | Aprovado pelo dono com a seção Projetos |
| 14/12/2026 | Grafo da Pesquisa usa os projetos do próprio site, com a fonte em link e uma pergunta sem resposta | Aprovado pelo dono com a seção Pesquisa |
| 14/12/2026 | Serviço de IA são dois núcleos: derrubar um passa a pergunta ao outro | Aprovado pelo dono com a seção Pesquisa |
| 14/12/2026 | Pesquisa usa a mesma carta aberta e a mesma pilha de Projetos | Aprovado pelo dono com a seção Pesquisa |
| 14/12/2026 | Em Serviços, escolher um serviço levanta as cartas dos projetos que o provam | Escolhido pelo dono entre três formas; seção pronta aprovada por ele |
| 14/12/2026 | Stack é um jogo de paciência: tudo se lê sem clicar, e puxar uma carta mostra os projetos que a usam | Escolhido pelo dono entre três formas; seção pronta aprovada por ele |
| 14/12/2026 | Sobre é uma carta de figura: virar troca o que procuro por quem sou | Escolhido pelo dono entre três formas; seção pronta aprovada por ele |
| 14/12/2026 | Foto na cor natural, sem tingir; uma só, sem a metade de cabeça para baixo | Pedidos do dono |
| 17/12/2026 | Rodapé é um cartão-postal: o assunto escolhido escreve a mensagem e o botão abre o WhatsApp ou o e-mail com ela pronta | Escolhido pelo dono entre duas formas |

import type { Content } from "./en";

const pt: Content = {
  games: {
    "gothic-ii-complete-classic": {
      "status": "Introdução e menus",
      "headline": "Gothic II inicia com Vulkan e a introdução volta a ter cores",
      "summary": "PPSA26050 v01.000.000 · O carregador resolve todas as 1.305 importações. O Vulkan usa o shader do jogo para alinhar cor e brilho em cada pixel.",
      "strengths": [
        "Os dois logotipos e a abertura de um novo jogo aparecem sem a cópia reduzida no canto superior esquerdo."
      ],
      "limits": [
        "O primeiro diálogo com Xardas exibe texto sobre um fundo escuro. A cena 3D não aparece e a jogabilidade ainda precisa ser verificada."
      ],
      "performance": "Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Um grupo ao redor de uma fogueira sob uma grande rocha na abertura"
    },
    "record-of-lodoss-war": {
      "status": "Playable · Completable",
      "headline": "O jogo chega ao labirinto com Vulkan após a correção do áudio",
      "summary": "PPSA05347 v01.000.001 · Entre os envios de áudio, o mixer permite que a thread do jogo em espera adquira o mutex. Os bloqueios aninhados permanecem ativos até a última liberação.",
      "strengths": [
        "Foram verificados a tela de título, o início da partida e o movimento de Deedlit na primeira área."
      ],
      "limits": [
        "Segundo o responsável pelo projeto, é possível concluir o jogo. O teste com a versão de desenvolvimento posterior à 0.3.7 cobriu a primeira área."
      ],
      "performance": "Primeiro quadro do Vulkan · 1,46–1,92 s · 8/8 · Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Deedlit na primeira área com a barra de vida e o minimapa"
    },
    "severed-steel": {
      "status": "Playable · Completable",
      "headline": "A taxa de quadros quase dobrou no tutorial de salto com Vulkan",
      "summary": "PPSA05106 v01.000.000 · Continue carrega o tutorial de salto. A versão de desenvolvimento agrupa gravações e evita limpezas repetidas quando a memória da imagem permanece intacta.",
      "strengths": [
        "A interface do menu permanece visível sobre o vídeo de fundo. Seleção de dificuldade, introdução, recarregamento do primeiro nível e movimento pelo teclado foram verificados."
      ],
      "limits": [
        "O teste cobriu uma cena com câmera fixa e a opção -noraytracing. As mudanças entraram na branch main após a versão 0.3.7."
      ],
      "performance": "A média subiu de 11,00 para 21,55 FPS. Em um minuto, as médias por intervalo de cinco segundos ficaram entre 20,4 e 22,0 FPS. Windows · Ryzen 7 7700 · RTX 3070 Ti · 1080p · Vulkan · 3264×1836",
      "imageAlt": "Tutorial de salto de Severed Steel com uma faixa azul luminosa na parede"
    },
    "astro-bot": {
      "status": "Em jogo · gráficos melhorados · FPS baixo",
      "headline": "Desfoque no local da queda corrigido no mesmo processo",
      "summary": "Metadados antigos de limpeza DCC apagavam o resultado nítido do cálculo antes do bloom. Ao ativar, desativar e reativar a preservação na mesma execução Vulkan, o mundo fica nítido, desfocado e nítido novamente. Efeitos e constantes de mistura continuam ativos. Passam 606 testes GPU/Vulkan e 18 casos na GPU nativa.",
      "strengths": [
        "As limpezas RG16F DCC e a proteção de texturas preparadas corrigem caminhos comuns de renderização. Shaders e efeitos continuam ativos.",
        "Passaram os testes nativos de conversão, substituição pela CPU e 64 configurações de sobrescrita completa de imagens."
      ],
      "limits": [
        "Restam 12 vínculos de armazenamento não resolvidos e cerca de 234,6 MiB de leituras da GPU por quadro. As linhas do perfil não mostram draws/dispatches rejeitados nem cálculo incompatível. Fases posteriores, correção gráfica completa e conclusão não foram verificadas."
      ],
      "performance": "Última cena do tutorial de movimento: 5,33 FPS em 30 segundos, câmera fixa com animações de repouso. Sem ganho comparativo nem novo teste da entrada de movimento. Aviso de despertar com DualSense: 4,77 / 4,80 / 4,67 FPS com a correção ligada/desligada/ligada, 30 segundos por intervalo. É uma correção visual, não uma aceleração nem um teste de movimentação livre. RTX 3070 Ti, Speed, perfil 1080p para a versão exata; HDR 2432×1368 e destinos finais 4K permanecem.",
      "imageAlt": "Primeiro tutorial de movimento de ASTRO BOT com mundo nítido, ASTRO e marcador de objetivo"
    },
    "goat-simulator-3": {
      "status": "Em jogo · imagem invertida · FPS baixos",
      "headline": "Cena controlável na fazenda alcançada",
      "summary": "PPSA04158 v01.000.000: Com os arquivos completos, a versão de desenvolvimento existente passa pelo longo carregamento do mundo e pela introdução da carroça. Aparecem a cabra, a bússola e a missão Goat Castle; movimento pelo teclado verificado.",
      "strengths": [
        "Menus offline, criação do mundo e movimento funcionam. Arquivos de salvamento não vazios são gravados; pausa e roda de gestos respondem."
      ],
      "limits": [
        "A cena e o HUD continuam invertidos verticalmente após fechar a pausa; as transições repetem partes do quadro. Persistem defeitos de materiais, imagens de armazenamento 3D não suportadas e vínculos de recursos não resolvidos. Áudio, recarga dos saves, multijogador e conclusão não verificados."
      ],
      "performance": "Mediana de 1,8 FPS (1,7–1,8): 30 leituras do contador da janela em 30,011 segundos sem movimento. RTX 3070 Ti, saída 1080p, alvos internos até 3200×1800, perfil Speed; caches mantidos.",
      "imageAlt": "Cena controlável de Goat Simulator 3 na fazenda com cabra, bússola e missão de cabeça para baixo"
    },
    "minecraft-legends": {
      "status": "Em jogo · falhas gráficas graves",
      "headline": "Tutorial inicial alcançado; movimento verificado",
      "summary": "PPSA05510 v01.013.000: A renomeação real de arquivos desbloqueia o banco de dados da campanha. Uma nova execução da versão em desenvolvimento chega ao herói montado, aos corações de vida e ao tutorial. Movimento e mudanças de direção pelo teclado funcionam.",
      "strengths": [
        "Menu principal, criação da campanha e primeira cena controlável do tutorial verificados."
      ],
      "limits": [
        "Persistem cores e iluminação muito distorcidas, grandes áreas pretas e texto incompleto. A inicialização também registra falhas de leitura de imagens. Carregamento de saves, qualidade do áudio e conclusão do jogo não foram verificados."
      ],
      "performance": "Não houve medição prolongada de FPS nesta captura. RTX 3070 Ti, saída 1920×1080, perfil Speed; caches existentes preservados.",
      "imageAlt": "Tutorial de Minecraft Legends com herói montado, corações de vida, cores distorcidas e áreas pretas"
    },
    "police-simulator-patrol-officers": {
      "status": "Introdução/menu · falhas gráficas",
      "headline": "Criação de carreira e seleção de distrito alcançadas",
      "summary": "PPSA05831 v01.000.000: Funcionam a inicialização, New Career e a confirmação do distrito. Um verde intenso corrompe o fundo do menu; a interface invertida e as cópias recursivas dificultam escolher o turno. O jogo na rua não foi verificado.",
      "strengths": [
        "Foram verificados o menu pelo teclado e a criação do arquivo de carreira."
      ],
      "limits": [
        "Corrupção gráfica grave; controle na rua, recarga do progresso e qualidade sonora não verificados."
      ],
      "performance": "Captura do menu: 16,3 FPS, leitura única. Seleção de distrito corrompida: 8,2–9,9 FPS, mediana 9,2, 30 leituras a cada segundo. RTX 3070 Ti, Speed, saída 1920×1080; alvos internos até 2560×1440. Não são FPS de jogabilidade.",
      "imageAlt": "Menu principal de Police Simulator com fundo verde muito corrompido"
    },
    "monster-boy-and-the-cursed-kingdom": {
      "status": "Em jogo · falhas gráficas",
      "headline": "Primeiro nível controlável alcançado",
      "summary": "PPSA02787 v01.000.004: Após correções nas consultas de portas NGS2, nos toques breves e nos serviços de salvamento, New Game salva e carrega o primeiro nível. O movimento foi verificado; grandes polígonos pretos persistem.",
      "strengths": [
        "Funcionam o menu, a criação do arquivo de progresso e o movimento no primeiro nível."
      ],
      "limits": [
        "Defeitos graves no fundo e no chão; conclusão do jogo, recarga do progresso e áudio audível não foram verificados."
      ],
      "performance": "Primeiro nível: 3,8–5,7 FPS, mediana 4,2; 30 leituras do contador a cada segundo. RTX 3070 Ti, 1920×1080, Speed. Havia compilação simultânea; não é uma medição isolada.",
      "imageAlt": "Primeiro nível de Monster Boy com interface, personagem, cabana e polígonos pretos"
    },
    "oxide-room-104": {
      "status": "Introdução · aviso GET UP · controles não verificados",
      "headline": "Tela preta após Cruz superada com renderização sem ray tracing",
      "summary": "PPSA07653 v01.000.000, compilação em desenvolvimento de 29 de outubro: o executável seleciona -noraytracing do Unreal por um arquivo de comandos virtual. Os arquivos instalados não mudam; a inicialização normal supera a parada gráfica reproduzida.",
      "strengths": [
        "A comparação alcança a introdução animada, legendas e o aviso GET UP: mais de 2.600 quadros sem parada da fila ou falha do convidado.",
        "Capturas de memória delimitadas para ponteiros FLAT corrigem as primeiras falhas de computação. Passam os 326 testes GPU e os testes do arquivo de comandos em diretórios e arquivos compactados."
      ],
      "limits": [
        "O ray tracing completo ainda falha em chamadas dinâmicas de shaders e na preparação BVH. Controle do personagem, progresso posterior, correção gráfica e qualidade do som audível não foram verificados."
      ],
      "performance": "Amostras diagnósticas da cena pesada: cerca de 0,6–0,7 s por quadro, não um benchmark controlado de gameplay. RTX 3070 Ti, Vulkan, saída 1920×1080; alvos internos até 3840×2160. Capturas e compilação afetaram partes do teste.",
      "imageAlt": "Logotipo de OXIDE Room 104 com GET UP e Options; quadro final exportado, não comprovação do controle do personagem"
    },
    "medieval-dynasty": {
      "status": "Menu principal · imagem invertida verticalmente",
      "headline": "O menu aparece, mas a imagem e o texto estão de cabeça para baixo.",
      "summary": "PPSA07933 v01.413.001: O executável chega ao menu principal. Fundo, logo e opções estão invertidos verticalmente. Cruz automático não abre uma fase durante o teste; gameplay não verificado.",
      "strengths": [
        "New Game, Load Game, Settings e Credits aparecem; nenhum guest fault registrado."
      ],
      "limits": [
        "38 dos 50 relatórios GPU contêm 72 vínculos storage não resolvidos. A relação com a inversão é desconhecida. Navegação manual não verificada.",
        "Os controles manuais, a qualidade do áudio, os salvamentos, a conclusão e a estabilidade prolongada não foram verificados."
      ],
      "performance": "Menu: mediana 32,3 FPS (28,8–33,2), 30 leituras em 29,763 s. Alvo interno máximo 1920×1080. Não é um teste de gameplay. Versão em desenvolvimento de 11 de outubro; RTX 3070 Ti, saída 1920×1080, perfil Speed. Caches preservados e comandos automáticos de Cruz ativados. O jogo controla a resolução interna.",
      "imageAlt": "Menu de Medieval Dynasty com aldeia nevada, logo e texto invertidos verticalmente"
    },
    "charons-staircase": {
      "status": "Primeira cena 3D · controles não verificados",
      "headline": "A introdução ilustrada chega à estrada na floresta.",
      "summary": "PPSA06603 v01.000.000: O executável alcança a primeira estrada em 3D. Um quadro de transição dura 32,342 s, sendo 26,810 s em falhas de cache dos pipelines gráficos. A cena aparece; controle e jogabilidade não foram verificados.",
      "strengths": [
        "Texto, árvores, iluminação e reflexos de lente aparecem; nenhum guest fault registrado."
      ],
      "limits": [
        "63 dos 64 relatórios GPU indicam vínculos storage não resolvidos, geralmente 72. O efeito visual e a correção da iluminação não foram determinados.",
        "Os controles manuais, a qualidade do áudio, os salvamentos, a conclusão e a estabilidade prolongada não foram verificados."
      ],
      "performance": "Floresta: mediana 9,1 FPS (8,0–9,3), 30 leituras em 29,852 s. Cruz automático ativo; alvo interno máximo 3456×1944. Não representa o jogo inteiro. Versão em desenvolvimento de 11 de outubro; RTX 3070 Ti, saída 1920×1080, perfil Speed. Caches preservados e comandos automáticos de Cruz ativados. O jogo controla a resolução interna.",
      "imageAlt": "Estrada inicial de Charon’s Staircase com árvores escuras, luz forte e reflexos de lente"
    },
    "pac-man-world-re-pac": {
      "status": "Introdução · título e termos",
      "headline": "Vídeo inicial e tela de título alcançados; as cores do vídeo estão incorretas.",
      "summary": "PPSA06399 v01.000.002: O executável inicializa o Unity e chega ao título e aos termos após o vídeo inicial. As cores do vídeo estão muito distorcidas. Cruz automático alterna as telas iniciais; o gameplay não foi verificado.",
      "strengths": [
        "Os 180 relatórios de falhas GPU têm contadores zerados; nenhum guest fault registrado."
      ],
      "limits": [
        "Contadores zerados não comprovam gráficos corretos. Nenhuma fase ou controle do personagem foi testado.",
        "Os controles manuais, a qualidade do áudio, os salvamentos, a conclusão e a estabilidade prolongada não foram verificados."
      ],
      "performance": "Transições iniciais: mediana de 9,55 FPS, 5,9–14,1 em 30 leituras durante 29,927 s. Atividade simultânea do launcher; não é um teste de cena fixa nem de gameplay. Versão em desenvolvimento de 11 de outubro; RTX 3070 Ti, saída 1920×1080, perfil Speed. Caches preservados e comandos automáticos de Cruz ativados. O jogo controla a resolução interna.",
      "imageAlt": "Logo de PAC-MAN WORLD Re-PAC e indicação de Cruz sobre uma ilha escura"
    },
    "keywe": {
      "status": "Playable · Completable",
      "headline": "Criação de salvamentos corrigida; o tutorial inicial está acessível.",
      "summary": "Compilação em desenvolvimento de 30 de outubro, Vulkan: corrigida a consulta de disponibilidade da memória de salvamento e incluído o módulo Dialogs.prx do jogo no carregamento adiado dos plugins Unity. O painel vazio e sem resposta foi corrigido sem alterar o jogo.",
      "strengths": [
        "Playable · Completable, confirmado pelo responsável do projeto em 30 de outubro de 2026.",
        "Um novo salvamento é gravado no disco e continua disponível após reiniciar. O teste chega ao tutorial dos correios com os dois kiwis e instruções de movimento e salto."
      ],
      "limits": [
        "Este teste de desenvolvimento verifica a criação e a recarga de salvamentos e o tutorial inicial. Não repete a campanha completa nem avalia dois controles ou a qualidade do áudio."
      ],
      "performance": "RTX 3070 Ti, 1920×1080, Vulkan. O limite de diagnóstico de 30 FPS não é uma medição nem um teste prolongado de desempenho.",
      "imageAlt": "Tutorial de KeyWe nos correios com dois kiwis e instruções de movimento, salto e impulso"
    },
    "super-woden-gp": {
      "status": "Menu principal · renderização melhorada · jogabilidade não verificada",
      "headline": "Texto do mapa restaurado no DirectX 12",
      "summary": "Compilação de desenvolvimento de 30 de outubro: transferências DMA_DATA ausentes deixavam os atlas de fontes preenchidos com 0xCD. A implementação restaura os rótulos do mapa, créditos e texto INFO, incluindo acentos franceses. Passam os 48 testes D3D12 e os testes nativos de GPU. A repetição de 72,4 segundos chega ao mapa sem falhas ou rejeições no registro; as corridas continuam sem verificação.",
      "strengths": [
        "As cópias na GPU aplicam a inversão vertical antes de desenhar a interface seguinte. Desenhos de tela inteira com buffers de vértices preservam a projeção e as UV do shader convidado.",
        "Os 267 testes Vulkan e as verificações nativas de renderização passam. A última execução automatizada registra contadores GPU-gap zerados e nenhuma falha do convidado."
      ],
      "limits": [
        "Vulkan: O consumo de memória continua crescendo: uma execução anterior chegou a cerca de 15 GB; a final foi limitada a 90 segundos e 8 GiB. A causa do travamento do computador não foi comprovada.",
        "Corridas, controles manuais, qualidade do áudio, salvamento e conclusão não foram verificados. A correção das cores das bandeiras não está confirmada."
      ],
      "performance": "DirectX 12, RTX 3070 Ti, 1920×1080. O limite de diagnóstico de 30 FPS não é um resultado medido nem um teste de corrida. As execuções anteriores de Vulkan aparecem separadamente abaixo.",
      "imageAlt": "Mapa de Super Woden GP no DirectX 12 com rótulos franceses, créditos e texto INFO legíveis"
    },
    "arcade-spirits-the-new-challengers": {
      "status": "Menu principal · vídeo de introdução · jogabilidade não verificada",
      "headline": "Arranque corrigido; mediana de 252,9 FPS no menu principal.",
      "summary": "Compilação de desenvolvimento de 11 de outubro, PPSA06409 v01.000.000: cinco importações scePthreadSem em falta usam agora semáforos contadores reais e esperas do escalonador. O Python/Ren’Py é inicializado e o runner assinado apresenta o menu principal. Um novo arranque com Cross automático seleciona START e chega ao vídeo de introdução com legendas.",
      "strengths": [
        "START, LOAD, PREFS, PRIZES e ABOUT aparecem sobre a imagem do título; a repetição chega à introdução Fist of Discomfort 2 Pro Tour.",
        "Os 517 relatórios de omissões GPU do menu e os 278 da repetição registam zero, sem falhas do programa convidado nem rejeições de imagens amostradas."
      ],
      "limits": [
        "A navegação manual no menu e a jogabilidade continuam por verificar: as pressões breves da ferramenta de interface não apareceram no diagnóstico Pad.",
        "A qualidade do áudio, a recuperação de gravações, a conclusão do jogo e a estabilidade prolongada não foram testadas. Zero omissões reportadas não garante as cenas posteriores."
      ],
      "performance": "Menu: mediana de 252,9 FPS, intervalo de 221,1–272,3 FPS em 30 leituras do contador da janela, espaçadas por um segundo, durante 29,939 segundos, sem entrada automática. RTX 3070 Ti, saída pedida de 1920×1080, alvo interno de 3840×2160. A captura da introdução mostra 200,3 FPS, uma observação isolada. Não são medições da jogabilidade nem uma comparação antes/depois.",
      "imageAlt": "Menu principal de Arcade Spirits com START, LOAD, PREFS, PRIZES e ABOUT sobre a imagem do título"
    },
    "arkanoid-eternal-battle": {
      "status": "Playable · Completable (Vulkan)",
      "headline": "Jogo completo confirmado no Vulkan com bom desempenho.",
      "summary": "7 de novembro de 2026: o responsável pelo projeto confirma que Arkanoid: Eternal Battle é totalmente jogável e pode ser concluído no Vulkan, com bons FPS. PPSA06328 v01.002.000. A confirmação atualiza o resultado anterior limitado ao menu; não houve uma nova partida completa automatizada.",
      "strengths": [
        "Jogo completo confirmado no Vulkan com bom desempenho."
      ],
      "limits": [
        "Este estado aplica-se ao Vulkan. Os resultados do DirectX 12 são registados separadamente; o multijogador online não foi novamente verificado."
      ],
      "performance": "Bons FPS durante o jogo relatados pelo responsável; sem nova medição numérica. Medição histórica do menu Vulkan de 11 de outubro: Menu: mediana de 45,6 FPS, intervalo de 43,5–46,6 FPS em 30 leituras do contador da janela, espaçadas por um segundo, ao longo de 29,962 segundos. As pressões automáticas de Cross permaneceram ativas. Ecrã de título: 138–149 FPS observados, sem medição de duração fixa. RTX 3070 Ti, saída pedida de 1920×1080, alvo interno de 3840×2160. São valores do menu, não de jogabilidade nem de uma comparação antes/depois.",
      "imageAlt": "Vulkan · 2026-10-11: Menu de modos de Arkanoid com os cartões Retro, Eternal Battle e Versus; contador a 45,2 FPS"
    },
    "raiden-iv-mikado-remix": {
      "status": "Playable · Completable",
      "headline": "Primeira fase, efeitos audíveis e menor custo de renderização.",
      "summary": "Compilação em desenvolvimento de 17 de outubro: o conjunto NGS2 comporta 1024 vozes de amostragem e a voz principal. A decodificação ATRAC9 e a leitura de áudio em memória recuperam os efeitos. Passes compatíveis e descritores de texturas reduzem o trabalho do driver.",
      "strengths": [
        "A primeira fase OverKill mostra a nave, inimigos, projéteis, cenário e HUD; morte e continuação foram verificadas.",
        "O usuário confirma os sons dos botões. Os quadros verificados não apresentam falhas de desenho ou despacho nem operações de computação sem suporte."
      ],
      "limits": [
        "Playable · Completable é a classificação atribuída pelo responsável do projeto. Este teste não verifica a conclusão do jogo nem a estabilidade em sessões longas.",
        "O teste de outubro revelou problemas na música de fundo. O novo teste mede apenas a taxa de quadros."
      ],
      "performance": "Raiden IV teve média de 127,56 FPS em 1.800 quadros da fase 1-1 sem limite de FPS no Windows a 1080p com uma RTX 3070 Ti. O trecho mais lento de 60 quadros caiu para 87,72 FPS, abaixo de 120 FPS.",
      "imageAlt": "Raiden IV com nave, formação inimiga, projéteis e HUD; pontuação 14000"
    },
    "dead-cells": {
      "status": "Menu principal · primeira fase visível · jogabilidade por verificar",
      "headline": "A primeira sala, a personagem e o HUD são visíveis; a música do menu já produz um sinal.",
      "summary": "Compilação de desenvolvimento de 11 de outubro, PPSA15552 v01.005.000: após adicionar oito importações NGS2, duas correções gerais restauram a imagem da fase e o processamento da música do menu. As cópias de ecrã inteiro respeitam agora a mistura e preservam a cena iluminada. As vozes do sampler NGS2 personalizado aceitam formato, blocos e altura do som em vez de misturarem silêncio.",
      "strengths": [
        "São visíveis a sala dos Aposentos dos Prisioneiros, a personagem, a arma, a dica do tutorial e o HUD.",
        "Os 101 relatórios periódicos registam zero falhas de draw/dispatch; a repetição não rejeita image_sample com InvalidStorageBinding."
      ],
      "limits": [
        "Pressões automáticas de Cross iniciaram a partida; combate, progressão, gravações e sessões longas não foram testados.",
        "O áudio do menu foi confirmado apenas pelos níveis da mistura, sem audição. As matrizes de áudio espacial e a distribuição pelos canais continuam incompletas."
      ],
      "performance": "Sete leituras do contador da janela na sala inicial: 59,2–68,1 FPS, incluindo 62,5 FPS na captura; não é uma mediana de um intervalo fixo. Leituras anteriores do menu: 71–72 FPS. RTX 3070 Ti, predefinição Speed e saída 1080p solicitada.",
      "imageAlt": "Dead Cells nos Aposentos dos Prisioneiros com a sala iluminada, personagem, tutorial e HUD"
    },
    "little-nightmares-enhanced-edition": {
      "status": "Em jogo · renderização incompleta",
      "headline": "Salvar e carregar funciona; 3,73–4,46 FPS no primeiro quarto.",
      "summary": "3 de outubro, PPSA10737 v01.004.000: gravações assíncronas preservam o progresso e um novo processo carrega o primeiro quarto ao continuar. HTILE, leituras imediatas da GPU agrupadas e quatro threads de cópia reduzem o custo de renderização. Os 5 FPS ainda não foram alcançados.",
      "strengths": [
        "Novo jogo, movimento, acompanhamento da câmera e isqueiro verificados.",
        "Saves não vazios são gravados e carregados após reiniciar o emulador."
      ],
      "limits": [
        "Persistem iluminação escura, materiais reflexivos incorretos e shaders FLAT/interseção de raios sem suporte.",
        "Falhas intermitentes do gerenciador de memória podem interromper a inicialização; conclusão e estabilidade prolongada não foram verificadas."
      ],
      "performance": "Build atual com padrões: 4,46 FPS junto à mala e 3,73 FPS após mover para a direita, em amostras de 30 segundos sem pausa. RTX 3070 Ti, saída 1080p, preset Speed e modo Performance do jogo; resolução interna controlada pelo jogo. Os 2,16 FPS anteriores não foram medidos na mesma posição. A meta de 5 FPS não foi atingida.",
      "imageAlt": "Six junto à mala no primeiro quarto; iluminação escura e materiais reflexivos incorretos persistem"
    },
    "gta-iii-definitive-edition": {
      "status": "Em jogo · movimento verificado",
      "headline": "Inicialização sem cache pelo launcher verificada; reflexos verdes corrigidos.",
      "summary": "Versão de desenvolvimento de 10 de outubro, PPSA03527 v1.007: o executável instalado e assinado chega automaticamente ao menu após os dois vídeos de abertura, sem os caches do emulador. Give Me Liberty mostra personagem, carro, ponte, HUD e minimapa. A ordem correta das gravações de buffers e imagens elimina o preenchimento verde observado nos reflexos; a análise compartilhada de shaders reduz o trabalho repetido da CPU.",
      "strengths": [
        "O launcher real chega ao menu sem cache e sem pular os vídeos; uma nova partida carrega a primeira missão.",
        "Movimento pelo teclado e mudança de direção verificados."
      ],
      "limits": [
        "A cena inicial não registra falhas de desenho ou de despacho de computação, nem vínculos de recursos de armazenamento não resolvidos; shaders posteriores e outros defeitos visuais não foram totalmente verificados.",
        "Em 11 de outubro foram relatadas sombras de carros e objetos que seguem o personagem e sombras duplicadas do personagem. A reprodução e a correção estão pendentes. Uma chamada rejeitada na inicialização com apenas um shader de vértices também está em investigação.",
        "Conclusão do jogo, estabilidade prolongada, recuperação de salvamentos e correção do áudio não foram verificadas."
      ],
      "performance": "Medições de 10–11 de outubro na posição inicial: 7,37 FPS no executável instalado após iniciar sem cache e 8,27 FPS após indexar a análise escalar de uniformes. Cada intervalo dura 30 segundos sem pausa. Uma amostra posterior de 7,10 FPS com movimento do usuário foi excluída da comparação com câmera fixa. Performance, Bloom/Motion Blur desativados, Classic Lighting ativado; saída 1080p, resolução interna controlada pelo jogo. Tráfego e horário variam. As mudanças posteriores no índice de buffers e nas chaves compactas de variantes aguardam uma medição sem intervenção; 10 FPS ainda não foram confirmados.",
      "imageAlt": "Personagem e carro de GTA III na Callahan Bridge após verificar a inicialização sem cache pelo launcher e corrigir os reflexos"
    },
    "subnautica-below-zero": {
      "status": "Jogável · Concluível",
      "headline": "Uma nova partida chega à área inicial; a câmera e a caminhada foram verificadas.",
      "summary": "Repetição de 3 de outubro, PPSA02457 v1.022.125: o executável instalado restaura a partida Survival e mostra o local nevado da queda e o HUD. A medição usa a versão atual após as alterações comuns do renderizador para GTA III; esta verificação não acrescenta novas correções.",
      "strengths": [
        "Verificados: nova partida, introdução, mundo, câmera e caminhada."
      ],
      "limits": [
        "Persistem iluminação escura, defeitos gráficos e pausas longas.",
        "Conclusão do jogo, correção do áudio e estabilidade prolongada continuam por verificar."
      ],
      "performance": "Novo processo, mesmo executável e partida Survival: menu a 15,50 FPS; duas medições de 30 segundos sem pausa e com câmara fixa a 12,70 e 8,50 FPS, 10,60 FPS combinados. Saída 1080p, Speed, caches aquecidas. Não houve paragem de dez segundos nestes intervalos, mas persistem atrasos mais curtos. O arranque anterior deu uma média de 9,52 FPS. É variação entre testes, não uma nova otimização; os 30 FPS continuam por atingir.",
      "imageAlt": "Local nevado da queda e HUD de sobrevivência de Subnautica: Below Zero na medição de 3 de outubro"
    },

    "terminator-2d-no-fate": {
      status: "Jogável · Finalizável",
      headline: "Terminado sem nenhum problema relatado.",
      summary:
        "O mantenedor terminou este jogo. Fundos, personagens, HUD, texturas e cores saem como pretendido e, desde a confirmação de 8 de setembro, é o título de referência mais estável do projeto.",
      strengths: [
        "Uma partida completa sem defeitos relatados.",
        "O alfa das texturas, a ordem dos canais e a amostragem sRGB preservam o equilíbrio de cores pretendido.",
        "HUD e arte dos personagens são desenhados com limpeza do começo ao fim.",
      ],
      limits: [
        "Os tempos por quadro ainda variam com a cena em vez de se manterem fixos.",
      ],
      performance:
        "Já aquecido, os quadros de inicialização ficam entre 22 e 65 ms na máquina de referência.",
      imageAlt:
        "Terminator 2D: No Fate, partida com o personagem, o HUD e uma cena no deserto, renderizada pelo PS5PCEM",
    },

    "asterix-obelix-slap-them-all": {
      status: "Jogável · Finalizável",
      headline: "Terminado de ponta a ponta, com introdução e interface corretas.",
      summary:
        "Partida completa confirmada. Jogo e interface são desenhados no sentido certo, e a introdução toca. A composição final em tela cheia permanece na GPU, e a saída preserva a orientação da janela convidada sem copiar um quadro pela memória do anfitrião.",
      strengths: [
        "Partida completa confirmada pelo mantenedor.",
        "O vídeo de introdução toca, e jogo e interface estão corretamente orientados.",
        "Uma sessão de desenvolvimento de 3.000 apresentações terminou sem um único envio rejeitado.",
      ],
      limits: [
        "O custo por quadro depende da densidade da cena em vez de ser fixo.",
      ],
      performance: "Teste de desenvolvimento de 9 de outubro: mediana de 46,45 → 162,20 FPS na cena inicial parada, amostras de 30 segundos do contador da janela, saída 1080p, RTX 3070 Ti. Fases posteriores não medidas.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partida numa floresta com o HUD e uma placa GO, renderizada pelo PS5PCEM",
    },

    "cat-quest-iii": {
      status: "Jogável · Finalizável",
      headline:
        "Terminado, com menus, diálogos e relevo da ilha bem desenhados.",
      summary:
        "Partida completa confirmada. Menus, cartas de aventura, diálogos, relevo da ilha e cores estão corretos nas cenas capturadas. Foi preciso corrigir a orientação do mundo, as passagens só de estêncil, o mapeamento de interpolantes AGC e a ordem dos canais na saída.",
      strengths: [
        "Partida completa confirmada pelo mantenedor.",
        "A lista de idiomas mantém seu texto e o recorta dentro do painel em vez de ser coberta.",
        "A seleção de aventura mostra a arte dos slots, os rótulos, os botões de adicionar e as setas de rolagem.",
      ],
      limits: [
        "O limite que resta é a taxa de quadros na ilha inicial, não a correção da renderização.",
      ],
      performance:
        "As amostras da ilha inicial têm mediana de 124 ms, cerca de 8 FPS, contra uns 148 ms antes do trabalho de otimização.",
      imageAlt:
        "Cat Quest III, partida na ilha com o HUD, montanhas e mar azul, renderizada pelo PS5PCEM",
    },

    "dreaming-sarah": {
      status: "Jogável · Finalizável (Vulkan)",
      headline: "Gameplay com Vulkan; DirectX 12 agora chega ao menu principal.",
      summary:
        "Compilação de desenvolvimento de 7 de novembro: DirectX 12 renderiza o menu principal após corrigir a rejeição de retângulos do tipo 17. Gameplay, controle da personagem e FPS com DirectX ainda não foram verificados. O status jogável/completável e as medições anteriores se referem ao Vulkan. A compilação de desenvolvimento de 10 de outubro envia intervalos de vértices comprovados em vez de buffers de sprites excessivos. As transferências caem de cerca de 78 para 4,9 MiB por quadro inicial. Movimento, salto e a próxima tela de plataformas foram verificados; o relato anterior de conclusão permanece registrado.",
      strengths: [
        "Partida completa confirmada pelo mantenedor.",
        "Início, 60 segundos: mediana 198.25 FPS, faixa 187.8–203.2. Após acordar: 197.25 FPS; próxima tela: 144.35 FPS (30 segundos cada).",
        "Título animado, cenas do mundo e NPCs são todos desenhados corretamente.",
      ],
      limits: [
        "Amostras do contador da janela em RTX 3070 Ti, saída 1080p e áudio ligado; não estabelecem um mínimo para o jogo inteiro.",
        "O carregamento exigiu restaurar eboot.bin e sce_module/libc.prx a partir das cópias deixadas pelo patcher de eboot da própria cópia, que havia truncado os dois.",
      ],
      performance:
        "Vulkan, 2026-10-10: Início, 60 segundos: mediana 198.25 FPS, faixa 187.8–203.2. Após acordar: 197.25 FPS; próxima tela: 144.35 FPS (30 segundos cada).",
      imageAlt:
        "Floresta inicial de Dreaming Sarah após limitar o envio de vértices",
    },

    "jurassic-park-classic-games-collection": {
      status: "Jogável · Finalizável",
      headline:
        "Inicialização restaurada; primeira fase verificada novamente.",
      summary:
        "O jogo volta a iniciar com o commit de desenvolvimento a3d371e. O teste de 8 de outubro de 2026 concluiu duas inicializações, chegou à primeira fase e confirmou que o mapa responde ao teclado. O relato anterior do desenvolvedor confirmando uma campanha concluída permanece no histórico.",
      strengths: [
        "A versão de desenvolvimento de 8 de outubro cria o atlas de fontes e chega à primeira fase.",
        "Partida completa confirmada pelo mantenedor.",
        "A seleção mostra capas, setas de navegação e uma prévia animada.",
        "A renderização na inicialização, o logotipo do título e o pedido de confirmação estão corretos.",
      ],
      limits: [
        "Percorrer repetidamente as prévias em vídeo pode esgotar um conjunto de descritores do AvPlayer, após o que as prévias seguintes congelam.",
        "O custo por quadro varia conforme o jogo da coleção e o hardware.",
      ],
      performance:
        "As medições anteriores das telas de título e seleção ficaram em torno de 27 e 33 ms por quadro. O teste de 8 de outubro verificou a inicialização e a primeira fase; não foi realizado um novo benchmark de FPS.",
      imageAlt:
        "Primeira fase de Jurassic Park nos portões do parque após a correção da inicialização do atlas de fontes, renderizada pelo PS5PCEM",
    },

    "jets-n-guns-2": {
      "status": "Jogável · Finalizável",
      "headline": "Terminado, com fases, HUD, pontuação e parallax todos corretos.",
      "summary": "Música e efeitos agora usam fluxos de saída separados. A correção de desenvolvimento de 9 de outubro também preserva a ordem PCM após o esvaziamento da fila e é posterior à versão 0.3.4. O desenvolvedor confirmou uma partida completa em 15 de setembro.",
      "strengths": [
        "Partida completa confirmada pelo mantenedor.",
        "Fases, HUD, pontuação, inimigos e camadas de parallax são todos desenhados corretamente.",
        "Música e efeitos não disputam mais um único dispositivo de saída."
      ],
      "limits": [
        "A gravação final do menu de 30 segundos ainda contém um intervalo silencioso de 30 ms; a causa não foi determinada.",
        "Os testes curtos de áudio no menu e em combate passaram; latência total e estabilidade prolongada não foram medidas."
      ],
      "performance": "O contador em combate mostrou 35,7–45,8 FPS em 9 de outubro. Os antigos 11–14 FPS são de outra versão e cena; não é uma comparação controlada de desempenho. DirectX 12, 7 de novembro: menu a 1.22 FPS durante 32.801 s; jogabilidade não revalidada.",
      "imageAlt": "Combate em Pirate Base durante o teste de áudio de 9 de outubro"
    },

    "the-precinct": {
      status: "Menu de título, filmes de introdução e um primeiro quadro no motor",
      headline:
        "Toca os dois filmes de introdução, desenha o menu de título e entra no carregamento frio do mundo.",
      summary:
        "O grafo convidado completo de seis imagens se liga, os plug-ins do Unity iniciam, e os dois filmes de introdução observados tocam como vídeo 4K sincronizado com som estéreo de 48 kHz. A arte do título e uma confirmação NEW GAME legível são desenhadas, e manter Triângulo inicia o carregamento do mundo. Uma sessão anterior protegida produziu o primeiro quadro de jogo verificado no motor.",
      strengths: [
        "Os dois filmes de introdução tocam como vídeo 3840×2160 sincronizado com som estéreo de 48 kHz.",
        "A arte completa do título em 1920×1080 e uma confirmação NEW GAME legível são desenhadas.",
        "A entrega de exceção a uma thread alvo conclui o aperto de mão de parada global do Unity.",
      ],
      limits: [
        "A primeira transição para o mundo ainda leva minutos: tradução de shaders no primeiro uso, compilação de pipelines pelo driver, envio sincrônico e preparação de recursos custam todos caro.",
        "Um contorno de compilador próprio deste título foi removido em favor do caminho geral de shaders, então a transição precisa de nova validação de ponta a ponta antes de qualquer afirmação sobre jogabilidade.",
      ],
      performance:
        "O quadro de carregamento do mundo agora mede 2,1 s contra 5,1 s, desde que a recuperação de descritores deixou de repetir o prólogo de cada kernel para cada recurso que ele nomeia.",
      imageAlt:
        "The Precinct, menu de título com a confirmação NEW GAME, renderizado pelo PS5PCEM",
    },

    "ghost-of-yotei": {
      status:
        "Reprodução da introdução · avisos de bônus · calibração de brilho · chega a cenas de jogo · não jogável",
      headline:
        "Os menus e a árvore aparecem, com defeitos visíveis e uma taxa de quadros muito baixa.",
      summary:
        "Carregamento, avisos de bônus, calibração de brilho e árvore com configurações aparecem. Testes anteriores chegaram a uma cinemática incompleta após a árvore. Em 13 de outubro, árvore/configurações registram 1,27 FPS; defeitos gráficos e longas pausas de compilação permanecem. Esta investigação não chegou ao controle do personagem.",
      strengths: [
        "Os filmes de introdução rodam a cerca de seus 30 FPS nativos, com o som começando em sincronia com a trilha.",
        "O indicador de carregamento, os avisos de bônus e a tela de calibração com a imagem do lobo, o controle deslizante e o aviso são todos desenhados.",
        "Cenas 3D tardias, incluindo a da árvore, chegam à tela com a música do menu audível.",
      ],
      limits: [
        "O controle do personagem continua sem verificação.",
        "Listras brilhantes, iluminação incompleta e vínculos de recursos não resolvidos permanecem.",
        "Compilação inicial, grandes transferências e alto consumo de memória atrasam transições.",
        "O travamento BVH anterior continua aberto; a sincronização das capturas não comprova estabilidade em execuções normais.",
      ],
      performance:
        "13 de outubro: 38 quadros apresentados em 30,001 segundos (1,27 FPS), árvore/configurações, RTX 3070 Ti, saída 1080p. Um quadro com compilação inicial leva 461,2 segundos, sendo 433,5 na criação de pipelines gráficos e de computação. São intervalos diferentes, não uma comparação controlada. Não há ganho de FPS medido para a última alteração de memória.",
      imageAlt:
        "Aviso Digital Deluxe Bonus de Ghost of Yōtei, renderizado pelo PS5PCEM",
    },

    "quake-ii-2023": {
      status: "Jogável · Finalizável",
      headline: "Terminado, com iluminação, modelos e armas restaurados.",
      summary:
        "Confirmado jogável em 16 de setembro de 2026 e reverificado em 25 de setembro como PPSA09477 v1.003. A iluminação das fases, as texturas, as armas e os NPCs estão visíveis: o mundo escuro e os modelos ausentes de compilações anteriores estão resolvidos na partida observada. Menus, HUD e controle funcionam todos.",
      strengths: [
        "Partida completa confirmada pelo mantenedor, com a renderização reverificada depois.",
        "Iluminação, texturas, armas e modelos de NPC aparecem; os defeitos anteriores de mundo escuro e geometria ausente desapareceram.",
        "Menus, HUD e entrada de controle se comportam corretamente.",
      ],
      limits: [
        "Combates carregados continuam bem abaixo dos picos, então os números altos não são um piso.",
        "O trabalho de desempenho continua.",
      ],
      performance:
        "O mantenedor relata picos de 60–70 FPS em cenas mais leves, enquanto combates carregados seguem nitidamente mais lentos. A reutilização de buffers e as limpezas pela GPU reduziram o custo das transferências.",
      imageAlt:
        "Quake II, partida com uma fase iluminada, inimigos visíveis e a arma do jogador, renderizada pelo PS5PCEM",
    },

    reanimal: {
      status: "Menu de título animado em 4K, com rótulos incompletos",
      headline:
        "Toca a sequência do logotipo e sustenta o grafo de renderização do menu de título animado.",
      summary:
        "Os módulos nativos e de firmware observados são resolvidos, a sequência do logotipo da empresa toca, e o menu de título animado em 3840×2160 continua sendo desenhado. O fundo com a boia, o logotipo, os reflexos da água e o aviso SELECT estão visíveis — os rótulos das opções do menu, não.",
      strengths: [
        "A sequência do logotipo da empresa toca e o menu de título animado em 4K se sustenta.",
        "Os buffers intermediários estreitos da interface do Unity já não substituem a saída completa.",
        "Os atlas de fontes R8 dinâmicos invalidam corretamente imagens amostradas obsoletas.",
      ],
      limits: [
        "Os rótulos centrais do menu ficam reduzidos a pequenas marcas vermelhas, então a navegação e a passagem para o jogo não estão verificadas.",
        "Desempenho e estabilidade em sessões longas não estão medidos, e nenhuma jogabilidade é afirmada.",
      ],
      imageAlt:
        "Menu de título animado de REANIMAL com rótulos incompletos, renderizado pelo PS5PCEM",
    },

    "ritas-rewind": {
      status: "Jogável · Finalizável",
      headline:
        "Terminado, da sequência da publicadora até o jogo no Command Center.",
      summary:
        "Confirmado jogável em 24 de setembro de 2026. A sequência da publicadora, o menu de título e o jogo são desenhados e respondem ao controle; a captura mostra o Ranger vermelho na fase de treinamento do Command Center com HUD, barra de vida, objetivos e indicações de botões.",
      strengths: [
        "Partida completa confirmada pelo mantenedor.",
        "As fibras cooperativas nativas mantêm intactas as pilhas convidadas suspensas.",
        "A implementação exata de V_SAD_U32, V_MUL_HI_I32 e V_CVT_FLR_I32_F32 removeu o shader de diagnóstico de reserva.",
      ],
      limits: [
        "A composição CRT convidada exata ainda produz ruído na máquina de referência, então um caminho de reserva estreitamente casado por assinatura de shader amplia a cena 4× em RGBA8 antes do pós-processamento.",
      ],
      performance:
        "A introdução mantém cerca de 13–20 ms por quadro. Quadros densos depois do menu, de umas 255 chamadas de desenho, custam perto de 470 ms, sobretudo pela preparação repetida de buffers convidados.",
      imageAlt:
        "Mighty Morphin Power Rangers: Rita's Rewind, partida com o Ranger vermelho no Command Center, renderizada pelo PS5PCEM",
    },

    "big-helmet-heroes": {
      status: "Menu principal e tutorial são desenhados · jogabilidade não verificada",
      headline:
        "Chega a um menu principal correto e a uma cena de tutorial, com quadros de um só dígito.",
      summary:
        "O título passa da introdução para um menu principal bem desenhado, com modelos de personagens, texturas, iluminação e cores, e segue para uma cena de tutorial. As correções cobriram o endereçamento de texturas Gen5 de amostra única, os alvos de renderização em camadas e a ordem dos canais na saída. O jogo em si não está verificado.",
      strengths: [
        "Um menu principal correto com modelos, texturas, iluminação e cores.",
        "A cena de tutorial é desenhada depois de corrigidos os travamentos na inicialização e no carregamento.",
        "A saída é um 1080p limpo, embora os alvos internos possam ser maiores.",
      ],
      limits: [
        "Jogabilidade, recuperação de saves e estabilidade em sessões longas estão todas não verificadas.",
        "Restam artefatos visuais, e cópias, preparação de recursos e esperas de GPU seguem caras.",
        "Ainda não se atingem 15 FPS estáveis no menu.",
      ],
      performance: "Mediana do menu: 9,4 FPS (9,0–9,5), antes 4,9 FPS; 45 amostras do contador da janela a cada segundo após aquecimento. RTX 3070 Ti, saída 1080p, resolução interna controlada pelo jogo. Todas as amostras abaixo de 15 FPS. Tutorial não medido novamente.",
      imageAlt: "Menu de Big Helmet Heroes com personagens, texto legível e relva laranja densa",
    },

    "tetris-effect-connected": {
      status:
        "Logotipos dos desenvolvedores · tela de licença legível · seleção do modo Journey · jogabilidade não verificada",
      headline:
        "Logotipos, tela de licença e seleção de Journey são desenhados, muito mais rápido que antes.",
      summary:
        "Verificado em 24 de setembro de 2026 com PPSA07923 v2.000.022. Uma composição traduzida substituiu as antigas substituições 4K especulativas, e as páginas de licença e de menu agora são desenhadas sem a interface duplicada e a costura vertical vistas em compilações anteriores. As duas telas também ficaram bem mais baratas.",
      strengths: [
        "A tela de licença e os menus são desenhados sem interface duplicada nem fronteira vertical de cena.",
        "Publicar preenchimentos lineares de metadados, com limpezas DCC R11G11B10 e RGB10A2, removeu as cópias de interface acumuladas.",
        "Um perfil de 128 alvos retém o conjunto de trabalho de cerca de 100 anexos em vez de saturar um cache menor.",
      ],
      limits: [
        "Elementos escuros da interface e uma ligação de textura de computação não resolvida seguem em aberto.",
        "A reprodução de vídeo posterior falha no decodificador H.264 convidado.",
        "A estabilidade em sessões longas e a jogabilidade não estão estabelecidas.",
      ],
      performance:
        "A mediana dos quadros de licença caiu de 235 ms para 159 ms, de cerca de 4,3 para 6,3 FPS. Os quadros amostrados de Journey caíram de 1127–1276 ms para 318–396 ms.",
      imageAlt:
        "Um quadro inicial de partículas de Tetris Effect, renderizado pelo PS5PCEM",
    },

    "propagation-paradise-hotel": {
      status:
        "Monta seu pacote, abre o arquivo de shaders, envia o primeiro buffer de comandos",
      headline: "Conclui a inicialização do Unreal até seu primeiro envio.",
      summary:
        "O pacote Unreal de 8,8 GiB é montado, a inicialização de ICU e da configuração se completa, o arquivo global de shaders pré-compilado é aberto, os shaders AGC são criados e o primeiro buffer de comandos é enviado. Nada se afirma sobre um quadro apresentado.",
      strengths: [
        "O pacote Unreal de 8,8 GiB é montado e a inicialização do motor se completa.",
        "O arquivo global de shaders pré-compilado é aberto e os shaders AGC são criados.",
        "O primeiro buffer de comandos chega ao envio.",
      ],
      limits: [
        "A etapa é anterior aos construtores de pacotes de sincronização atuais e precisa de uma sessão nova.",
        "A saída de VR não tem ponte para um headset no anfitrião, então não há nada para onde apresentar.",
      ],
    },

    "pistol-whip": {
      status: "Carrega seus módulos de VR e depois os arquivos do Unity",
      headline: "Vai até o carregamento dos arquivos de dados do Unity.",
      summary:
        "O plug-in nativo de PS VR2 e o módulo Burst são ambos carregados, e o título começa a carregar seus arquivos de dados do Unity. Tudo a partir daí depende de um suporte de VR que o projeto adiou de propósito.",
      strengths: [
        "O plug-in nativo de PS VR2 e o módulo Burst são carregados com sucesso.",
        "O carregamento dos arquivos de dados do Unity começa.",
      ],
      limits: [
        "Suporte a headset, rastreamento, controles e OpenXR no anfitrião está adiado de propósito.",
      ],
    },
  },

  history: {
    "jets-d3d12-performance-20261107": {
      "title": "DirectX 12: menos cópias de retorno, menu a 1.22 FPS",
      "summary": "A compilação em desenvolvimento de 7 de novembro preserva a ordem de desenho entre comandos acquire da GPU, usa cópias paralelas e amplia o cache de superfícies. O menu registra 1.22 FPS (40 quadros / 32.801 s), contra 0.7–0.8 FPS observados anteriormente. A saída continua em 3840×2160. Os 51 testes D3D12 e os testes nativos da GPU passaram. Transferências e remoções do cache ainda limitam o desempenho; a jogabilidade em DirectX não foi verificada. O estado jogável e concluível refere-se ao Vulkan.",
      "imageAlt": "DirectX 12: menos cópias de retorno, menu a 1.22 FPS"
    },
    "dreaming-sarah-d3d12-startup-20261107": {
      "title": "DirectX 12: inicialização corrigida e menu principal verificado",
      "summary": "Compilação de desenvolvimento de 7 de novembro: DirectX 12 renderiza o menu principal após corrigir a rejeição de retângulos do tipo 17. Gameplay, controle da personagem e FPS com DirectX ainda não foram verificados. O status jogável/completável e as medições anteriores se referem ao Vulkan. Os 51 testes de D3D12 e toda a suíte nativa de GPU passaram; o quarto vértice do shader convidado e seus atributos são preservados.",
      "imageAlt": "Menu principal de Dreaming Sarah renderizado com DirectX 12 após a correção dos retângulos"
    },
    "arkanoid-d3d12-startup-20261107": {
      "title": "DirectX 12: arranque e menu restaurados",
      "summary": "Compilação de desenvolvimento de 7 de novembro: LOD explícito, filtros anisotrópicos min/mag compatíveis e texturas BC7 nativas corrigem as interrupções no arranque. O ecrã de título e a seleção de modo aparecem no DirectX 12. Passaram os 51 testes D3D12 e toda a bateria GPU, incluindo 544 comparações de filtragem. Jogabilidade, conclusão e qualidade do áudio no DirectX não foram verificadas; Playable · Completable refere-se ao Vulkan. O menu continua muito lento; é uma correção do arranque, não um resultado de desempenho.",
      "imageAlt": "Captura DirectX 12: seleção de modo do Arkanoid com a arte restaurada"
    },
    "arkanoid-vulkan-playthrough-20261107": {
      "title": "Vulkan: jogável e concluível",
      "summary": "7 de novembro de 2026: o responsável pelo projeto confirma que Arkanoid: Eternal Battle é totalmente jogável e pode ser concluído no Vulkan, com bons FPS. PPSA06328 v01.002.000. A confirmação atualiza o resultado anterior limitado ao menu; não houve uma nova partida completa automatizada."
    },
    "big-helmet-heroes-d3d12-startup-20261105": {
      title: "DirectX 12: dois bloqueios de inicialização corrigidos",
      summary: "A compilação de desenvolvimento de 5 de novembro executa operações de imagem em shaders de computação e suporta saída SDR compactada de 10 bits. Big Helmet Heroes apresenta o primeiro quadro preto e depois para devido aos metadados de limpeza rápida CMASK ainda não suportados. O menu e a jogabilidade não foram alcançados; não há ganho de FPS comprovado. Os 50 testes D3D12 e a verificação nativa completa de GPU passam. O resultado anterior em Vulkan permanece inalterado.",
    },
    "jets-d3d12-startup-20261105": {
      "title": "Inicialização corrigida no DirectX 12",
      "summary": "A compilação em desenvolvimento de 5 de novembro corrige MissingDepthTarget no primeiro desenho de cor ao respeitar os formatos de profundidade/stencil desativados. O DirectX 12 nativo chega ao menu principal animado; os 50 testes e a suíte completa de GPU passam. Em 149,6 segundos, o teste chega ao quadro registrado 108; a renderização continua lenta. Jogabilidade, qualidade do áudio e conclusão não foram verificadas no DirectX. Playable · Completable continua sendo o resultado do Vulkan.",
      "imageAlt": "Menu principal de Jets 'n' Guns 2 no DirectX 12 após a correção de inicialização"
    },
    "astro-bot-dcc-movement-20261101": {
      "title": "Vulkan: tutorial de movimento nítido, 5,33 FPS",
      "summary": "A mesma execução reconhece o movimento do DualSense e chega ao tutorial em terceira pessoa com o marcador de objetivo. O responsável também relata o desfoque corrigido na janela do jogo. Com câmera fixa, 160 quadros em 30,000633 segundos resultam em 5,33 FPS. A imagem permanece nítida. Três amostras do perfil não mostram draws/dispatches rejeitados nem cálculo incompatível; restam 12 vínculos de armazenamento não resolvidos e 234,6 MiB de leituras GPU por quadro. Não é uma comparação de aceleração nem uma nova verificação da entrada de movimento.",
      "imageAlt": "Primeiro tutorial de movimento de ASTRO BOT com mundo nítido, ASTRO e marcador de objetivo"
    },
    "astro-bot-compute-dcc-20261101": {
      "title": "Desfoque no local da queda corrigido no mesmo processo",
      "summary": "Metadados antigos de limpeza DCC apagavam o resultado nítido do cálculo antes do bloom. Ao ativar, desativar e reativar a preservação na mesma execução Vulkan, o mundo fica nítido, desfocado e nítido novamente. Efeitos e constantes de mistura continuam ativos. Passam 606 testes GPU/Vulkan e 18 casos na GPU nativa. Aviso de despertar com DualSense: 4,77 / 4,80 / 4,67 FPS com a correção ligada/desligada/ligada, 30 segundos por intervalo. É uma correção visual, não uma aceleração nem um teste de movimentação livre. RTX 3070 Ti, Speed, perfil 1080p para a versão exata; HDR 2432×1368 e destinos finais 4K permanecem. Restam 12 vínculos de armazenamento não resolvidos e cerca de 255,9 MiB de leituras da GPU por quadro. As linhas do perfil não mostram draws/dispatches rejeitados nem cálculo incompatível. Fases posteriores, correção gráfica completa e conclusão não foram verificadas.",
      "imageAlt": "Local da queda de ASTRO BOT nítido com o aviso DualSense após restaurar a preservação DCC"
    },
    "astro-bot-blend-constants-20261101": {
      "title": "Vulkan: preservar a cena ao aplicar bloom",
      "summary": "A passagem de bloom solicitava uma constante de mistura de destino de 0,9, mas o Vulkan usava zero e descartava a cena nítida. Agora o renderizador transmite as quatro constantes do jogo e reutiliza os pipelines quando elas mudam. Os efeitos continuam ativos. Os 605 testes GPU/Vulkan e as verificações nativas da GPU passam. A comparação visual no local da queda está pendente; não há alegação de ganho de FPS. Acompanhamento: as constantes de mistura sozinhas não eliminaram o desfoque no jogo. Limpezas DCC obsoletas também foram identificadas; a entrada de cálculo/DCC acompanha essa correção."
    },
    "astro-bot-uniform-samplers-20261101": {
      "title": "Vulkan: recuperação de samplers condicionais",
      "summary": "Um sampler não resolvido fazia rejeitar um draw no local da queda. Agora a escolha de ramificações uniformes é comprovada pelos dados atuais do shader, sem adivinhar samplers nem ignorar draws. Os 603 testes GPU/Vulkan e a compilação passam; a reprodução privada do shader recupera o sampler. O novo executável chega ao título. A imagem e o desempenho no local da queda ainda não foram verificados; não se afirma que o desfoque esteja corrigido."
    },
    "astro-bot-crash-site-copies-20261101": {
      "title": "Vulkan: controlo no local da queda e custo das transferências",
      "summary": "O controlo foi confirmado após agitar o DualSense e mover o analógico esquerdo. Quatro intervalos de jogo sem movimento deram 4,67–5,16 FPS; agrupar transferências de conclusão não demonstrou melhoria no jogo. Persistem desfoque forte, um draw falhado por quadro analisado e 12 ligações de armazenamento por resolver. Cópias CPU grandes e contíguas usam o conjunto de trabalhadores existente; mantêm-se os caminhos com um participante e com espaçamento entre linhas. Passam os 601 testes GPU/Vulkan. Ganhos em cópias isoladas não equivalem a ganhos de FPS. A comparação do título após aquecimento deu 12,67 contra 12,69–12,71 FPS, sem ganho global significativo comprovado. Uma comparação posterior no mesmo processo, com o tutorial de movimento visível, mediu 5,51 / 5,56 / 5,56 / 5,44 FPS (desligado/ligado/ligado/desligado), cerca de +1,4% nessa série. As leituras da GPU permaneceram em 234,6 MiB por quadro.",
      "imageAlt": "ASTRO controlável no local da queda; o desfoque da cena permanece"
    },
    "astro-bot-linear-readbacks-20261101": {
      "title": "Vulkan: leituras de imagens agrupadas, +0,95% no título",
      "summary": "Resultados independentes partilham uma transferência GPU antes do sinal de conclusão. Testes nativos com três imagens reduzem os envios de 4 para 2, preservando os dados da CPU; regiões sobrepostas mantêm o caminho anterior. Os 271 testes Vulkan passam. Quatro intervalos de 45 segundos repetem 11,71 FPS sem agrupamento e 11,82 com ele. O volume lido e 12 vínculos de armazenamento não resolvidos permanecem. Ainda não foi medido um ganho durante o jogo.",
      "imageAlt": "Ecrã de título de ASTRO BOT após agrupar leituras de imagens lineares"
    },
    "astro-bot-1080p-title-20261101": {
      "title": "Perfil 1080p verificado: comparação na tela de título",
      "summary": "Para o executável exato PPSA21564 v01.018.000, SHA-256 e 13 verificações de bytes protegem o patch 1080p na memória; os arquivos do jogo não mudam. RTX 3070 Ti, Vulkan: 11,10 → 11,63 FPS em 90 segundos e 11,05 → 11,43 FPS em mais 60 (+3,5–4,8%). Alguns alvos de 2432×1368 e 4K permanecem. 18 testes passaram.",
      "imageAlt": "Tela de título de ASTRO BOT com o perfil 1080p verificado"
    },
    "astro-bot-1080p-wakeup-20261101": {
      "title": "Instrução para despertar no local da queda: 4,63 FPS",
      "summary": "O teste com patch chega à instrução do DualSense: 278 quadros / 60,0004 s = 4,63 FPS. Trechos da introdução medem 9,92 e 7,50 FPS. Essas cenas não têm comparação equivalente sem patch; o controle livre não foi confirmado neste teste. Persistem transferências elevadas, desfoque e avisos de sampler. O ganho na tela de título não comprova ganho na jogabilidade.",
      "imageAlt": "Cena desfocada do despertar de ASTRO BOT com a instrução do DualSense"
    },
    "keywe-save-slots-20261030": {
      "title": "Criação de salvamentos corrigida; o tutorial inicial está acessível.",
      "summary": "Compilação em desenvolvimento de 30 de outubro, Vulkan: corrigida a consulta de disponibilidade da memória de salvamento e incluído o módulo Dialogs.prx do jogo no carregamento adiado dos plugins Unity. O painel vazio e sem resposta foi corrigido sem alterar o jogo. Um novo salvamento é gravado no disco e continua disponível após reiniciar. O teste chega ao tutorial dos correios com os dois kiwis e instruções de movimento e salto. Playable · Completable, confirmado pelo responsável do projeto em 30 de outubro de 2026.",
      "imageAlt": "Tutorial de KeyWe nos correios com dois kiwis e instruções de movimento, salto e impulso"
    },
    "super-woden-gp-d3d12-fonts-20261030": {
      "title": "Texto do mapa restaurado no DirectX 12",
      "summary": "Compilação de desenvolvimento de 30 de outubro: transferências DMA_DATA ausentes deixavam os atlas de fontes preenchidos com 0xCD. A implementação restaura os rótulos do mapa, créditos e texto INFO, incluindo acentos franceses. Passam os 48 testes D3D12 e os testes nativos de GPU. A repetição de 72,4 segundos chega ao mapa sem falhas ou rejeições no registro; as corridas continuam sem verificação.",
      "imageAlt": "Mapa de Super Woden GP no DirectX 12 com rótulos franceses, créditos e texto INFO legíveis"
    },
    "super-woden-gp-d3d12-startup-20261030": {
      "title": "DirectX 12 chega ao mapa após os logótipos",
      "summary": "A compilação em desenvolvimento de 30 de outubro adiciona alvos e texturas RGBA16F, valores predefinidos de hardware nas entradas de fragmento, texturas 3D e amostragem R16_UNORM. Numa RTX 3070 Ti a 1920×1080, um teste de 120,6 segundos com entrada programada chega ao mapa sem as interrupções anteriores; o supervisor termina o teste. O pico amostrado de memória privada é de 4.227 MiB. Passam os 46 testes D3D12 e as verificações GPU, incluindo 1.360 comparações de texturas volumétricas. Vários rótulos continuam a aparecer como retângulos sólidos. O limite de diagnóstico de 30 FPS não é uma medição; corridas, qualidade do áudio e estabilidade prolongada continuam por verificar.",
      "imageAlt": "Mapa de Super Woden GP capturado pelo renderizador DirectX 12: os ícones aparecem, mas vários rótulos são retângulos sólidos"
    },
    "super-woden-gp-ui-orientation-20261029": {
      "title": "Duas correções Vulkan restauram a orientação da interface",
      "summary": "Cópias na GPU aplicam a inversão Y imediatamente; desenhos de tela inteira com buffers de vértices executam o shader convidado. A captura do mapa mostra a orientação corrigida. Passam 267 testes Vulkan e as verificações de renderização; o crescimento de memória continua sem solução. Compilação de desenvolvimento.",
      "imageAlt": "Mapa de Super Woden GP com rótulos, ícones, créditos e linha INFO orientados corretamente"
    },
    "super-woden-gp-dealer-check-20261029": {
      "title": "Concessionária capturada na mesma execução automatizada",
      "summary": "A mesma execução limitada chega à concessionária com BUY/EXIT e estatísticas corretamente orientados. Captura do renderizador, sem teste de corrida. O limite de diagnóstico de 30 FPS não é benchmark; controles manuais, áudio e salvamento não verificados.",
      "imageAlt": "Concessionária de Super Woden GP com carro azul e BUY, EXIT e estatísticas orientados corretamente"
    },
    "oxide-room-104-raster-startup-20261029": {
      "title": "Tela preta após Cruz superada com renderização sem ray tracing",
      "summary": "PPSA07653 v01.000.000, compilação em desenvolvimento de 29 de outubro: o executável seleciona -noraytracing do Unreal por um arquivo de comandos virtual. Os arquivos instalados não mudam; a inicialização normal supera a parada gráfica reproduzida. A comparação alcança a introdução animada, legendas e o aviso GET UP: mais de 2.600 quadros sem parada da fila ou falha do convidado. O ray tracing completo ainda falha em chamadas dinâmicas de shaders e na preparação BVH. Controle do personagem, progresso posterior, correção gráfica e qualidade do som audível não foram verificados.",
      "imageAlt": "Logotipo de OXIDE Room 104 com GET UP e Options; quadro final exportado, não comprovação do controle do personagem"
    },
    "quake2-d3d12-cubemaps-20261029": {
      title: "DirectX 12: arrays de texturas, níveis mip e filtragem anisotrópica",
      summary: "A compilação em desenvolvimento corrige a recuperação de descritores de vértices via SCC e adiciona arrays cúbicos/2D, cadeias mip, atributos planos e filtragem anisotrópica no shader. Passam os 324 testes de GPU, 44 de D3D12 e as verificações nativas de GPU, incluindo 280 comparações de quadros completos para cadeias mip e 128 para anisotropia. A captura mostra o aviso inicial; a demonstração automática e os FPS durante o jogo em D3D12 ainda não foram verificados.",
      imageAlt: "Aviso de fotossensibilidade de Quake II em DirectX 12 nativo; captura de inicialização, não de gameplay",
    },
    "quake2-d3d12-mrt-20261029": {
      title: "DirectX 12: descompressão de profundidade e destinos mistos",
      summary: "A versão em desenvolvimento processa a passagem observada de descompressão de profundidade com exportação nula e suporta até oito destinos de cor simultâneos em RGBA8 UNORM/SNORM e RG16 float. Todos os 41 testes D3D12 e as verificações GPU passam, incluindo mistura independente e atualização única de profundidade/stencil. A demonstração automática de Quake II ainda exige verificação completa; não há FPS de gameplay confirmados em D3D12. Os resultados de jogabilidade e capturas anteriores referem-se ao Vulkan.",
    },
    "quake2-d3d12-indirect-bias-20261029": {
      title: "DirectX 12: desenho indireto e viés de profundidade das sombras",
      summary: "A compilação em desenvolvimento de 29 de outubro implementa desenho indireto com contador e viés fracionário de profundidade das sombras no Quake II. Os 39 testes unitários de D3D12 e todos os testes de GPU passam. A execução avança até MissingAttachment na descompressão de profundidade. Menu, demonstração automática e FPS no DirectX 12 ainda não foram verificados. Os resultados jogáveis e as capturas anteriores referem-se ao Vulkan.",
    },
    "astro-bot-rgb-mask-performance-20261024": {
      "title": "A preservação exata do alfa acelera uma passagem HDR",
      "summary": "Uma passagem RGBA16F com escrita apenas em RGB na NVIDIA cai de 161,45 para 3,59 ms em reprodução isolada. A cópia e restauração com inteiros na GPU preservam todos os bits alfa, os efeitos e a resolução. Passam os 267 testes Vulkan e a verificação de todos os valores alfa de 16 bits. Comparação da tela inicial no mesmo processo: 11,55 FPS antes e 12,20–12,35 FPS com a otimização, ativada por padrão no novo executável. A medição comparável durante o jogo ainda está pendente; estes números não são FPS de gameplay."
    },
    "astro-bot-texture-min-lod-20261024": {
      "title": "Correção de texturas remove defeitos da cinemática inicial",
      "summary": "Image MIN_LOD agora impede a leitura de níveis de textura que o jogo ainda não carregou. O ruído colorido nos painéis e o brilho excessivo de arco-íris desaparecem nas cenas iniciais repetidas; o responsável confirma a correção visual. Passam os 266 testes Vulkan e oito casos GPU nativos. Novas capturas de antes e depois documentam esta compilação em desenvolvimento. Cinemática inicial: 327 quadros / 30,0001754 s = 10,90 FPS. Gameplay anterior: 6,97 FPS em outra cena/compilação; sem comparação direta de aceleração. RTX 3070 Ti, Vulkan, saída 1080p, scanout 4K controlado pelo jogo. Compilação em desenvolvimento.",
      "imageAlt": "Interior da nave de ASTRO BOT após corrigir as texturas, com painéis e superfícies dos robôs limpos"
    },
    "astro-bot-compute-loops-20261024": {
      "title": "Interrupção do ciclo de partículas reproduzida isoladamente",
      "summary": "Uma carga Vulkan reconstruída para na iteração 2340 de 4000 com o limite de 65 536 blocos. Limites finitos maiores produzem resultados completos e idênticos byte a byte. O limite compute geral passa para 1 048 576 visitas de bloco, com erro explícito ao esgotá-lo; os testes GPU incluem um ciclo complexo de 5550 iterações. A cinemática intermediária ainda apresenta defeitos de cor e materiais. Falta verificar a jogabilidade da compilação final; não se anunciam novos FPS nem uma correção gráfica completa.",
      "imageAlt": "Cinemática intermediária de ASTRO BOT com robôs, painéis com ruído e brilho colorido excessivo"
    },
    "astro-bot-graphics-20261024": {
      "title": "Controle confirmado, correções gráficas e duas novas capturas",
      "summary": "As limpezas RG16F DCC e a correção de propriedade do cache preservam texturas preparadas. O mantenedor relata gráficos corrigidos após reiniciar. A introdução registra 8,87 FPS em 266 quadros durante 30 segundos; os 6,97 FPS anteriores são de outra cena. Passaram os testes GPU nativos e 64 configurações de sobrescrita. Os contadores de erros e recursos não resolvidos estão zerados nos quadros analisados; a nova verificação do local da queda está pendente. Uma captura posterior da cena ainda mostra superfícies manchadas e artefatos de cor; os gráficos não foram totalmente corrigidos.",
      "imageAlt": "Introdução espacial de ASTRO BOT com planeta e asteroides após as correções gráficas"
    },
    "gothic-ii-vulkan-20261215": {
      "title": "Gothic II inicia com Vulkan e a introdução volta a ter cores",
      "summary": "Os dois logotipos e a abertura de um novo jogo aparecem sem a cópia reduzida no canto superior esquerdo. O primeiro diálogo com Xardas exibe texto sobre um fundo escuro. A cena 3D não aparece e a jogabilidade ainda precisa ser verificada.",
      "imageAlt": "Um grupo ao redor de uma fogueira sob uma grande rocha na abertura"
    },
    "record-of-lodoss-war-vulkan-20261213": {
      "title": "O jogo chega ao labirinto com Vulkan após a correção do áudio",
      "summary": "Foram verificados a tela de título, o início da partida e o movimento de Deedlit na primeira área. Primeiro quadro do Vulkan · 1,46–1,92 s · 8/8. Segundo o responsável pelo projeto, é possível concluir o jogo. O teste com a versão de desenvolvimento posterior à 0.3.7 cobriu a primeira área.",
      "imageAlt": "Deedlit na primeira área com a barra de vida e o minimapa"
    },
    "severed-steel-vulkan-20261213": {
      "title": "A taxa de quadros quase dobrou no tutorial de salto com Vulkan",
      "summary": "A média subiu de 11,00 para 21,55 FPS. Em um minuto, as médias por intervalo de cinco segundos ficaram entre 20,4 e 22,0 FPS. O teste cobriu uma cena com câmera fixa e a opção -noraytracing. As mudanças entraram na branch main após a versão 0.3.7.",
      "imageAlt": "Tutorial de salto de Severed Steel com uma faixa azul luminosa na parede"
    },
    "raiden-iv-release-20261212": {
      "title": "Raiden IV · Vulkan · 0.3.7",
      "summary": "Raiden IV teve média de 127,56 FPS em 1.800 quadros da fase 1-1 sem limite de FPS no Windows a 1080p com uma RTX 3070 Ti. O trecho mais lento de 60 quadros caiu para 87,72 FPS, abaixo de 120 FPS."
    },
    "severed-steel-exposure-20261021": {
      "title": "Corrigida a intermitência de quadros pretos no primeiro nível",
      "summary": "Os dados de exposição da GPU agora chegam à memória da CPU antes do sinal de conclusão; o utilizador confirmou que a intermitência desapareceu. Também foram corrigidos a limpeza do buffer de velocidade, o recorte da posição final dos vértices e as vistas de profundidade em array de uma camada. Última medição sem movimento: 261 quadros / 30,0004 s = 8,70 FPS. RTX 3070 Ti, Vulkan, Speed, caches mantidas, saída 1920×1080; alvos internos até 3264×1836. Não comprova um aumento de velocidade. Versão em desenvolvimento; testes pausados após esta verificação. A correção completa dos gráficos continua por verificar. O ray tracing não está implementado; o parâmetro local -noraytracing continua necessário. Uma primeira versão candidata falhou na alocação de memória; ainda não foram atingidos 13 FPS.",
      "imageAlt": "Severed Steel, Trash Compactor após a correção dos dados de exposição, com objetivo e instrução de movimento"
    },
    "severed-steel-gameplay-20261021": {
      "title": "Recarregamento do nível e teste de movimento",
      "summary": "Continue chega novamente a Trash Compactor; o movimento pelo teclado foi verificado. Seis leituras sem movimento: 9,2–10,1 FPS, média 9,75. O novo teste não regista falha do convidado nem dispatch rejeitado, mas os defeitos visuais persistem. A captura sem edição mostra 8,3 FPS após o intervalo medido; a conclusão do jogo não foi verificada.",
      "imageAlt": "Severed Steel: Trash Compactor com objetivo, indicação de movimento e defeitos gráficos escuros e pontilhados"
    },
    "severed-steel-menu-20261020": {
      "title": "Interface do menu restaurada; arranque sem ray tracing",
      "summary": "O shader RT original falha com InvalidScalarCall e a espera pela thread de renderização expira. Adicionar -noraytracing ao ue4commandline.txt existente contorna localmente esse caminho. O tamanho scratch do cabeçalho do shader e a apresentação de vídeo corrigida acompanham a recuperação de New Game e da seleção de dificuldade. Não se afirma suporte completo de RT.",
      "imageAlt": "Severed Steel: seleção de dificuldade de New Game com texto legível e botão Play"
    },
    "raiden-iv-audio-rendering-20261017": {
      "title": "Classificação Playable, correção parcial do áudio e nova captura",
      "imageAlt": "Raiden IV com nave, formação inimiga, projéteis e HUD; pontuação 14000",
      "summary": "O responsável atribui Playable · Completable. Melhorias nas vozes NGS2, efeitos ATRAC9, passes e descritores. Um trecho da primeira fase registra 39,75 FPS em 1193 quadros; combates posteriores ficam em cerca de 18–22 FPS. Música de fundo ainda incorreta e conclusão não verificada. Captura direta do renderizador."
    },
    "astro-bot-storage-readbacks-20261016": {
      "title": "Menos cópias; título com média de 20.07 FPS",
      "summary": "O renderizador evita 26,125 MiB de cópias obsoletas por quadro; a busca de filas evita cerca de 117 verificações repetidas de ponteiros. A medição contínua registra 20.07 FPS em 2.640 quadros, com blocos de 60 entre 18.39 e 21.68. Passam 680 testes HLE, 274 testes Vulkan e 64 configurações nativas de sobrescrita. Persistem doze vínculos de recursos não resolvidos e defeitos nas cenas; o controle do personagem não foi confirmado.",
      "imageAlt": "Tela de título animada de ASTRO BOT após alterações nas cópias de memória e na busca de filas"
    },
    "astro-bot-resource-walks-20261016": {
      "title": "Preparação de recursos atualizada: média de 17,83 FPS no título",
      "summary": "Referências aos dados de shaders, chaves compactas, hashes de conteúdo e máscaras de escrita dos laços reduzem trabalho da CPU. Omitir operações escalares inertes na CPU mede 17,85 → 17,88 FPS, uma diferença inconclusiva. O teste final de 2.640 quadros atinge média de 17,83 FPS; passam 582 testes GPU/Vulkan e cinco verificações nativas. Restam doze vínculos de recursos não resolvidos e defeitos nas cenas; 20 FPS e controle do personagem não foram confirmados.",
      "imageAlt": "Título animado de ASTRO BOT após mudanças nos percursos de recursos e verificações de conteúdo"
    },
    "astro-bot-resource-costs-20261015": {
      "title": "Menor custo de CPU; média de 18,05 FPS no título",
      "summary": "Leituras contíguas de texturas, menor inicialização temporária e caches de análise estática reduzem o trabalho da CPU. A nova consulta da GPU mede 17,78 → 18,02 FPS na comparação; 2.640 quadros contínuos confirmam média de 18,05 FPS. Passam 573 testes GPU/Vulkan e a validação nativa. Restam doze vínculos de recursos não resolvidos e defeitos nas cenas; o controle do personagem não foi verificado.",
      "imageAlt": "Tela de título animada de ASTRO BOT com logotipo e indicação de botão após otimizar a preparação de recursos"
    },
    "astro-bot-uniform-scan-20261015": {
      "title": "Menos leituras na análise de ramificações",
      "summary": "Revisão de AnyPS5/KytyPS5: evitadas 49 leituras desnecessárias da CPU por quadro e reutilizados índices de instruções de textura compute. Comparação posterior: 14,95 contra 14,91 FPS, 660 quadros por modo; sem ganho comprovado, 25 FPS não atingidos. Passam 560 testes GPU/Vulkan e a validação nativa; permanecem 12 vínculos de armazenamento não resolvidos. A especialização de ramificações gráficas uniformes reduziu os FPS e continua desativada.",
      "imageAlt": "Título de ASTRO BOT na validação de leituras e texturas"
    },
    "astro-bot-entry-scalars-20261015": {
      "title": "Reutilizar leituras escalares verificadas",
      "summary": "AnyPS5 e KytyPS5 analisados; removida a preparação repetida dos buffers de leituras escalares iniciais comprovadas. Título: 14,92 contra 15,02 FPS, 660 quadros por modo; sem ganho medido, 25 FPS não atingidos. Cerca de 411 preparações evitadas por quadro. Passam 558 testes GPU/Vulkan e a validação gráfica nativa.",
      "imageAlt": "Título de ASTRO BOT após validar leituras escalares"
    },
    "astro-bot-descriptor-semantics-20261014": {
      "title": "Leituras escalares e descritores divididos",
      "summary": "A análise do AnyPS5 ajudou a corrigir campos escalares não usados e descritores de textura limitados montados por várias cargas. Título: 14.97 FPS em 660 quadros. Passam 556 testes GPU/Vulkan e os testes nativos; dez falhas RDNA2 também existem na versão base. Nova captura; 25 FPS e controle do personagem não confirmados.",
      "imageAlt": "Título de ASTRO BOT após correções dos descritores"
    },
    "astro-bot-draw-capture-20261014": {
      "title": "Captura de dados e comparação de cache",
      "summary": "Título: 15,33 contra 15,22 FPS, 660 quadros por ajuste. Dados sem possibilidade de reutilização deixam de ser copiados e ter hash calculado. Um cache maior não melhora o FPS; o limite anterior permanece. Passam 553 testes e as verificações Vulkan. Nova captura; 25 FPS e controle do personagem não confirmados.",
      "imageAlt": "Título de ASTRO BOT após otimizar a captura de dados"
    },
    "astro-bot-storage-layouts-20261014": {
      "title": "Memória de texturas e limites exatos de laços",
      "summary": "Comparação do título: 14.48 contra 14.26 FPS, 660 quadros por ajuste. A conversão GPU preserva o preenchimento; escritas completas comprovadas evitam uploads. A análise escalar compartilhada respeita limites exatos de instruções. Passam 551 testes e as verificações nativas do Vulkan. Nova captura; 25 FPS e controle do personagem não confirmados.",
      "imageAlt": "Tela inicial de ASTRO BOT após alterações na memória de texturas"
    },
    "astro-bot-static-analysis-20261014": {
      "title": "Análise estática e texturas de 8/16 bits",
      "summary": "Comparação do título: 14.25 contra 14.19 FPS, 660 quadros por ajuste. Reutilização da análise de chamadas/NGG, consultas de buffers reduzidas e esperas Vulkan limitadas. Transformações GPU de 8/16 bits verificadas; uploads storage mais lentos continuam desativados. 548 testes passam. Nova captura; 25 FPS e controle do personagem não confirmados.",
      "imageAlt": "Tela inicial de ASTRO BOT após alterações na análise estática"
    },
    "astro-bot-scalar-merges-20261014": {
      "title": "Análise escalar e conclusão em fila",
      "summary": "Comparação equilibrada do título: 13.79 contra 13.43 FPS, 660 quadros por configuração. Menos análise repetida de shaders, buffers alterados indexados, esperas satisfeitas em fila e cópias grandes mais rápidas. Passam 542 testes GPU/Vulkan. Nova captura inicial; 25 FPS não foram atingidos e o controle do personagem não foi verificado.",
      "imageAlt": "Tela inicial de ASTRO BOT após otimizar a análise escalar"
    },
    "astro-bot-bounded-recording-20261014": {
      "title": "Gravação limitada e verificação exata da memória",
      "summary": "O limite de gravação de comandos de 250 μs elevou a comparação equilibrada do título de 11.69 para 12.43 FPS. Alterações posteriores de memória deram 12.55 contra 12.49 FPS: sem ganho adicional comprovado, mas evitam 26,125 MiB de hashing redundante por quadro. Passam 537 testes GPU/Vulkan e 64 configurações de sobrescrita. Nova captura inicial; 25 FPS e controle do personagem não foram verificados.",
      "imageAlt": "Tela inicial de ASTRO BOT após limitar a gravação de comandos"
    },
    "astro-bot-scalar-checkpoints-20261014": {
      "title": "Capturas e transferências escalares menores",
      "summary": "As capturas dos registros ocupam metade do espaço e mantêm o rastreamento de dependências. As transferências escalares escrevem apenas os valores usados pelo shader. Passam 535/535 testes GPU/Vulkan; as verificações nativas usam buffers preenchidos com valores diferentes de zero e cobrem entradas variáveis, ciclos, pixels e preparação paralela/compartilhada. A tela inicial alcançou 11,62 FPS em 1.320 quadros. A comparação equilibrada das transferências mediu 11,79 contra 11,69 FPS, com 660 quadros por configuração: apenas 0,9% de diferença observada. Sem nova captura ou teste de controle do personagem; 25 FPS ainda não foram alcançados."
    },
    "astro-bot-cpu-baselines-20261014": {
      "title": "Menos cópias de imagens na CPU",
      "summary": "As somas de verificação dos texels substituem as cópias retidas; a leitura verificada da memória convidada evita a cópia temporária. Comparações do título: 11,19 contra 10,83 FPS para as somas e 11,51 contra 11,36 FPS para leitura direta, 660 fotogramas por opção. Cada etapa elimina uma cópia de CPU de 26,125 MiB por fotograma. Passaram 32 configurações nativas com preenchimento, novas escritas da CPU, somas indisponíveis, cancelamentos e alternativas; a publicação de mips também passou. Sem nova captura nem verificação visual ou de controlo. A meta de 25 FPS continua por atingir."
    },
    "astro-bot-relative-moves-20261014": {
      "title": "Acessos indiretos aos registos dos shaders",
      "summary": "Os movimentos indexados por M0 preservam agora leituras e escritas indiretas, máscaras de execução e ciclos. Passaram 128 verificações na GPU e 534/534 testes GPU/Vulkan. A animação inicial após aquecimento mediu 10,85 FPS em 1320 fotogramas, semelhante à compilação anterior. O registo não mostrou novas falhas de desenho ou despacho. Sem nova captura ou verificação visual e de controlo; a meta de 25 FPS ainda não foi atingida."
    },
    "astro-bot-full-stores-20261014": {
      "title": "Sobrescrita completa de imagens verificada",
      "summary": "Uma análise conservadora do shader evita carregar pixels antigos da saída e preserva o preenchimento, escritas posteriores da CPU e a recuperação após cancelar a preparação. Passam os testes GPU com comandos imediatos e agrupados e 532 testes GPU/Vulkan. Comparação do título: 9,45 FPS ativado contra 9,36 desativado, 660 quadros por opção, evitando 25,38 MiB de uploads por quadro. A primeira comparação de leitura de superfícies antigas deu 9,64 contra 9,67 FPS, sem omitir nenhuma leitura. A meta de 25 FPS não foi atingida; sem nova captura ou confirmação do controle do personagem. Incluindo superfícies DCC nas mesmas verificações de cobertura, a comparação final atinge 10,95 contra 9,68 FPS (660 quadros por ajuste, cerca de 13,1% mais rápido), evitando uma leitura de superfície por quadro. Os testes nativos também preservam os metadados DCC."
    },
    "astro-bot-native-layouts-20261014": {
      "title": "Transferências nativas de imagens: correção e FPS",
      "summary": "Os testes GPU preservam texels, preenchimento e escritas mais recentes da CPU. Leituras exatas dos buffers preservam áreas já publicadas; lotes de conclusão reutilizam cópias antecipadas válidas. Passam 259/259 testes Vulkan. Fases comparáveis da tela de título: 9,42 FPS com transferências nativas contra 9,55 com CPU; após corrigir a leitura antecipada, 9,50 contra 9,55 FPS. Essas transferências experimentais continuam desativadas por padrão. Leituras exatas de intervalos internos não foram usadas em sua medição. A meta de 25 FPS não foi atingida; sem nova captura ou confirmação do controle do personagem."
    },
    "astro-bot-gds-publication-20261014": {
      "title": "Ordem do GDS e novas medições da sequência inicial",
      "summary": "As capturas adiadas do GDS preservam os contadores após reinicializações posteriores; as transferências agrupadas e a sobrescrita completa de imagens passam nos testes nativos. A sequência inicial com cache aquecido registra 9,20–9,65 FPS em 20 segundos. As comparações com as alterações ativadas e desativadas ficam em cerca de 9–10 FPS, sem ganho confirmado. Passam 256/256 testes Vulkan. Visualizações incompatíveis ainda exigem cerca de 20 MiB de leitura dos alvos de renderização por quadro. Sem nova captura ou verificação dos controles: a automação de janelas estava indisponível. A meta de 25–30 FPS não foi atingida."
    },
    "astro-bot-performance-20261014": {
      "title": "Otimização gráfica: medições do título e da multidão",
      "summary": "Versão em desenvolvimento de 14 de outubro: cerca de 9–10 FPS no título com caches aquecidos; 46 quadros em 10 segundos (4,60 FPS) na multidão. Estados de comandos compartilhados, análise limitada de recursos, recuperação do cache e transferências nativas GPU reduzem custos. Passam 272/272 testes GPU e 256/256 Vulkan. A última transferência 2D storage-to-color passa testes nativos, mas ainda não foi medida no jogo. Persistem defeitos gráficos, o controle do personagem não foi verificado e a meta de 25–30 FPS não foi atingida. Sem nova captura; a imagem é de 13 de outubro."
    },
    "astro-bot-lighting-20261013": {
      "title": "Sincronização de waves elimina faixas de iluminação",
      "summary": "Desvios escalares de toda a wave e barreiras LDS convergentes corrigem as faixas repetidas. Limites BVH e ponteiros opacos de nós filhos são corrigidos; capturas PSR v9 opcionais concluem a consulta com limite de 16 384 blocos. Amostras posteriores não registram falhas draw/dispatch, mas quatro programas foram rejeitados antes da ativação. Superfícies escuras/manchadas persistem; jogabilidade e ganho sustentado de FPS não verificados.",
      "imageAlt": "Cinemática de chegada de ASTRO BOT com uma pequena nave e uma nave caída; persistem superfícies escuras e manchadas"
    },
    "astro-bot-startup-20261013": {
      "title": "Correções de inicialização e da corrupção verde",
      "summary": "Correções JSON, APR, fontes e shaders permitem chegar à cinemática de diagnóstico com aliases locais de fontes e propagação acústica desativada. A correção SDWA elimina a forte corrupção verde; esse primeiro teste ainda rejeita quatro programas de computação BVH. O controle do personagem não foi confirmado.",
      "imageAlt": "Cinemática de chegada de ASTRO BOT com uma pequena nave e uma nave caída; persistem superfícies escuras e manchadas"
    },
    "yotei-renderer-followup-20261013": {
      "title": "Melhorias gerais do renderizador e repetições completas de computação",
      "summary": "Build em desenvolvimento de 13 de outubro: árvore e configurações apresentam 38 quadros em 30,001 segundos (1,27 FPS). As alterações reduzem comandos Vulkan e cópias de camadas repetidos, indexam metadados de shaders, compactam shaders grandes de snapshots e liberam capacidade excedente de quadros na RAM. Os testes nativos passam; duas repetições completas reproduzem byte a byte todos os 26 e 25 buffers vinculados. Listras, iluminação incorreta, grandes transferências e compilação inicial lenta permanecem. O travamento anterior na travessia BVH continua aberto: capturas adicionam sincronização. Os testes foram interrompidos com pouca memória disponível no Windows. Controle do personagem e ganho de FPS não foram confirmados; a última alteração de memória ainda não foi medida no jogo.",
      "imageAlt": ""
    },
    "goat-simulator-3-gameplay-20261013": {
      "title": "Primeira captura de gameplay na fazenda e medição de FPS",
      "summary": "PPSA04158 v01.000.000: Com os arquivos completos, a versão de desenvolvimento existente passa pelo longo carregamento do mundo e pela introdução da carroça. Aparecem a cabra, a bússola e a missão Goat Castle; movimento pelo teclado verificado. Mediana de 1,8 FPS (1,7–1,8): 30 leituras do contador da janela em 30,011 segundos sem movimento. RTX 3070 Ti, saída 1080p, alvos internos até 3200×1800, perfil Speed; caches mantidos. A cena e o HUD continuam invertidos verticalmente após fechar a pausa; as transições repetem partes do quadro. Persistem defeitos de materiais, imagens de armazenamento 3D não suportadas e vínculos de recursos não resolvidos. Áudio, recarga dos saves, multijogador e conclusão não verificados.",
      "imageAlt": "Cena controlável de Goat Simulator 3 na fazenda com cabra, bússola e missão de cabeça para baixo"
    },
    "minecraft-legends-gameplay-20261013": {
      "title": "Correção do banco da campanha e primeira captura de gameplay",
      "summary": "Operações rename reais substituem os erros de função não suportada e permitem ao LevelDB criar CURRENT. Todos os 653 testes HLE passam. A nova execução chega ao tutorial controlável, mas falhas gráficas e de texto graves permanecem. Versão em desenvolvimento, sem confirmação de conclusão do jogo.",
      "imageAlt": "Tutorial de Minecraft Legends com herói montado, corações de vida, cores distorcidas e áreas pretas"
    },
    "police-simulator-career-20261012": {
      "title": "Criação de carreira e seleção de distrito alcançadas",
      "summary": "PPSA05831 v01.000.000: Funcionam a inicialização, New Career e a confirmação do distrito. Um verde intenso corrompe o fundo do menu; a interface invertida e as cópias recursivas dificultam escolher o turno. O jogo na rua não foi verificado.",
      "imageAlt": "Menu principal de Police Simulator com fundo verde muito corrompido"
    },
    "monster-boy-gameplay-20261012": {
      "title": "Primeiro nível controlável alcançado",
      "summary": "PPSA02787 v01.000.004: Após correções nas consultas de portas NGS2, nos toques breves e nos serviços de salvamento, New Game salva e carrega o primeiro nível. O movimento foi verificado; grandes polígonos pretos persistem.",
      "imageAlt": "Primeiro nível de Monster Boy com interface, personagem, cabana e polígonos pretos"
    },
    "oxide-room-104-startup-20261011": {
      "title": "O aviso de salvamento aparece; depois há falhas de shaders e da fila.",
      "summary": "PPSA07653 v01.000.000: Dois testes passam pela vinculação. Cruz automático leva à tela preta com erros FLAT, IMAGE_BVH_INTERSECT_RAY, InvalidScalarCall e DMA_DATA. A repetição apenas com teclado mostra o aviso de salvamento. Gameplay não verificado.",
      "imageAlt": "Aviso de salvamento de Oxide Room 104 com ícone branco e Cruz OK sobre fundo vermelho escuro"
    },
    "medieval-dynasty-startup-20261011": {
      "title": "O menu aparece, mas a imagem e o texto estão de cabeça para baixo.",
      "summary": "PPSA07933 v01.413.001: O executável chega ao menu principal. Fundo, logo e opções estão invertidos verticalmente. Cruz automático não abre uma fase durante o teste; gameplay não verificado.",
      "imageAlt": "Menu de Medieval Dynasty com aldeia nevada, logo e texto invertidos verticalmente"
    },
    "charons-staircase-startup-20261011": {
      "title": "A introdução ilustrada chega à estrada na floresta.",
      "summary": "PPSA06603 v01.000.000: O executável alcança a primeira estrada em 3D. Um quadro de transição dura 32,342 s, sendo 26,810 s em falhas de cache dos pipelines gráficos. A cena aparece; controle e jogabilidade não foram verificados.",
      "imageAlt": "Estrada inicial de Charon’s Staircase com árvores escuras, luz forte e reflexos de lente"
    },
    "pac-man-world-re-pac-startup-20261011": {
      "title": "Vídeo inicial e tela de título alcançados; as cores do vídeo estão incorretas.",
      "summary": "PPSA06399 v01.000.002: O executável inicializa o Unity e chega ao título e aos termos após o vídeo inicial. As cores do vídeo estão muito distorcidas. Cruz automático alterna as telas iniciais; o gameplay não foi verificado.",
      "imageAlt": "Logo de PAC-MAN WORLD Re-PAC e indicação de Cruz sobre uma ilha escura"
    },
    "keywe-pthread-audio3d": {
      "title": "Estado de cancelamento de threads e Audio3d desbloqueiam a inicialização",
      "summary": "Foram implementados o estado de cancelamento por thread, o retorno do valor anterior e a validação de argumentos, além de sete APIs Audio3d com filas PCM próprias, posição/ganho e mixagem estéreo simultânea. Todos os 635 testes HLE passam. A seleção de salvamento é alcançada, mas a tela preta seguinte continua sem solução. Áudio espacial completo e gameplay não confirmados. Versão em desenvolvimento.",
      "imageAlt": "Painel SAVE SLOT de KeyWe com três espaços vazios e indicações Select/Delete sobre fundo preto"
    },
    "super-woden-gp-pthread-cleanup": {
      "title": "Rotinas de limpeza de threads desbloqueiam a inicialização do Unity",
      "summary": "Implementados __pthread_cleanup_push_imp e __pthread_cleanup_pop_imp com uma lista LIFO por thread convidada na memória fornecida por quem chama. Pop remove a entrada antes do callback; pthread_exit executa as rotinas restantes antes dos destrutores TLS. Todos os 627 testes HLE passam. Uma terceira execução chega ao menu do mapa com entradas Cross/Down automáticas. A captura mostra 71,8 FPS, mas textos invertidos e cores incorretas nas bandeiras persistem. Corridas não testadas. Compilação de desenvolvimento.",
      "imageAlt": "Menu principal do mapa de Super Woden GP após corrigir a inicialização, ainda com textos invertidos"
    },
    "arcade-spirits-pthread-semaphores": {
      "title": "Semáforos contadores pthread permitem o arranque e a introdução",
      "summary": "Implementados scePthreadSemInit, Wait, Trywait, Post e Destroy sobre o armazenamento comum de semáforos. As esperas suspendem a thread e consomem sinais; Post reserva um sinal antes de acordar o destinatário. A tentativa não bloqueante sem sinais, o excesso do contador, identificadores inválidos e a destruição com threads em espera devolvem erros. Passam os 625 testes HLE. O runner recompilado e assinado chega ao menu com uma mediana de 252,9 FPS em 30 leituras; uma repetição com Cross automático abre o vídeo inicial com legendas legíveis. Controlos manuais, jogabilidade e qualidade do áudio por verificar. Compilação de desenvolvimento.",
      "imageAlt": "Vídeo inicial de Fist of Discomfort 2 Pro Tour em Arcade Spirits com legendas legíveis; contador a 200,3 FPS"
    },
    "arkanoid-fiber-startup": {
      "title": "Arranque com fibras corrigido e grandes atlas do menu restaurados",
      "summary": "Implementados sceFiberGetInfo, sceFiberRename, pthread_mutexattr_setpshared privado do processo e fsync real, partilhado com sceKernelFsync. As pilhas HLE próprias de cada fibra evitam transbordos; a migração sincronizada permite retomar tarefas de carregamento noutra thread. Um limite separado de 512 MiB para transferir imagens amostradas aceita os atlas BC7 de 16K sem aumentar os limites dos framebuffers. Passam os 623 testes HLE e os 244 testes Vulkan; o runner recompilado e assinado chega ao título e ao menu de modos em arranques repetidos. Mediana do menu: 45,6 FPS em 30 leituras. Jogabilidade não verificada; compilação de desenvolvimento.",
      "imageAlt": "Imagem do título de Arkanoid: Eternal Battle restaurada com o pedido START; contador a 138,0 FPS"
    },
    "raiden-iv-startup-depth": {
      "title": "Arranque corrigido; limpezas de profundidade restauram o primeiro nível",
      "summary": "O carregador distingue os metadados de versão da biblioteca das tabelas dinâmicas, em vez de ler um segmento ausente de 39 bytes. As consultas de ficheiros e racks NGS2 e a cache de fontes estão implementadas; as texturas compactadas de 16 bits usam a ordem correta dos canais. A publicação em Vulkan das limpezas completas do plano de profundidade elimina o nível negro. O teste final com entrada automática chega ao primeiro nível com disparos e inimigos visíveis. Passam os 921 testes do carregador, HLE e Vulkan e duas verificações nativas de limpeza na GPU. É uma compilação de desenvolvimento; a reprodução ATRAC9 no sampler, o cancelamento de threads ativas e a jogabilidade completa continuam incompletos.",
      "imageAlt": "Primeiro nível de Raiden IV com a nave a disparar, inimigos, terreno e interface; pontuação 4090"
    },
    "dead-cells-level-menu-audio": {
      "title": "Composição da cena e áudio do sampler personalizado corrigidos",
      "summary": "Um atalho de cópia ignorava a mistura e substituía a cena iluminada por uma imagem emissiva preta. Limitá-lo à mistura por substituição restaura a fase e a personagem. O rack NGS2 personalizado (0x4001) aceita agora formato, blocos e altura do som; a mistura do menu passa do silêncio para um pico próximo de 0,12 da escala completa. A música ainda não foi confirmada por audição. Sete leituras na sala inicial vão de 59,2 a 68,1 FPS; combate, progressão e gravações não foram testados.",
      "imageAlt": "Dead Cells nos Aposentos dos Prisioneiros com a sala iluminada, personagem, tutorial e HUD"
    },
    "dead-cells-ngs2-link": {
      "title": "Funções de áudio NGS2 permitem ao Dead Cells fazer a ligação e chegar ao jogo",
      "summary": "A versão de desenvolvimento de 11 de outubro implementa oito funções de libSceNgs2 de que o Dead Cells precisa para fazer a ligação: a criação do sistema de áudio e dos racks num buffer do jogo e as funções de geometria de áudio 3D — base do ouvinte, atenuação por distância, cone, efeito Doppler e panorâmica entre altifalantes. Todas as chamadas observadas têm sucesso. O menu principal é desenhado corretamente, a 71–72 FPS segundo o contador da janela; no jogo aparecem o HUD e a dica do tutorial, mas a fase e a personagem estão escuras. O menu principal não tem som; o jogo tem.",
      "imageAlt": "Menu principal do Dead Cells com a arte da atualização Clean Cut"
    },
    "sarah-bounded-vertex-uploads": {
      "title": "Intervalos de vértices comprovados eliminam envios excessivos",
      "summary": "A compilação de desenvolvimento de 10 de outubro envia intervalos de vértices comprovados em vez de buffers de sprites excessivos. As transferências caem de cerca de 78 para 4,9 MiB por quadro inicial. Movimento, salto e a próxima tela de plataformas foram verificados; o relato anterior de conclusão permanece registrado. Início, 60 segundos: mediana 198.25 FPS, faixa 187.8–203.2. Após acordar: 197.25 FPS; próxima tela: 144.35 FPS (30 segundos cada). Amostras do contador da janela em RTX 3070 Ti, saída 1080p e áudio ligado; não estabelecem um mínimo para o jogo inteiro.",
      "imageAlt": "Floresta inicial de Dreaming Sarah após limitar o envio de vértices"
    },
    "subnautica-acm-convolution": {
      "title": "A reverberação ACM corrige o áudio atrasado e corrompido",
      "summary": "O ACM agora calcula a reverberação por convolução e rejeita a espera pelo primeiro lote inválido. Antes, o FMOD misturava um buffer não preenchido, causando estalos, NaN e silêncio prolongado. Duas novas inicializações produzem PCM válido em 11–13 segundos; o responsável confirmou som claro. A explicação anterior sobre Options foi retirada. Os 606 testes HLE passam. Cortes breves, defeitos gráficos e a meta de 30 FPS continuam pendentes.",
      "imageAlt": "Menu de Subnautica durante o teste de áudio ACM"
    },
    "asterix-msaa-depth-passes": {
      "title": "Correção de profundidade e estêncil MSAA acelera a floresta inicial",
      "summary": "A versão de desenvolvimento de 9 de outubro preserva a quantidade de amostras nas passagens de profundidade e estêncil, restaura máscaras e elimina quatro leituras acidentais de imagem completa por quadro. A mediana do contador de FPS na cena inicial parada sobe de 46,45 para 162,20 em amostras de 30 segundos, com RTX 3070 Ti e saída 1080p. Movimento e primeiro encontro com romanos foram verificados novamente. Passam os 233 testes Vulkan e as verificações nativas 2×/4×. É uma correção geral do renderizador após 0.3.4, não um mínimo em todas as fases nem uma nova partida completa.",
      "imageAlt": "Astérix na floresta inicial com indicadores verdes do HUD após a correção MSAA"
    },
    "quake2-raw-pcm-audio": {
      "title": "Blocos PCM restauram o áudio de Quake II",
      "summary": "A versão de desenvolvimento de 9 de outubro processa PCM estéreo, comandos compactos e blocos NGS2 de 256 amostras. Uma gravação de dez segundos da demonstração passa do silêncio total a ter áudio, sem blocos de 10 ms totalmente silenciosos. Roteamento e efeitos continuam incompletos. Não é uma nova partida completa nem um teste FPS; os 602 testes HLE passaram.",
      "imageAlt": "Demonstração de Quake II durante o teste de áudio PCM"
    },
    "subnautica-audio-clock": {
      "title": "Relógio de áudio corrigido; som e FPS do menu verificados",
      "summary": "Subnautica já emitia som após confirmar a tela inicial. A fila de um bloco agora preserva as frações de tempo. Medições separadas de 30 segundos mostram 14,4 FPS com som, 14,9 sem saída e 15,2 após a correção; os contadores não comprovam um ganho controlado. Gravações longas ainda contêm interrupções breves.",
      "imageAlt": "Menu de Subnautica durante o teste do relógio de áudio"
    },
    "asterix-watched-video-buffers": {
      "title": "A introdução reutiliza corretamente os buffers de vídeo",
      "summary": "A correção de 9 de outubro restaura a inicialização com o rastreamento de páginas GPU ativo. O FFmpeg escrevia diretamente em páginas de vídeo protegidas após o envio das texturas, travando no terceiro quadro. Vídeo e áudio agora usam o buffer existente do host antes de publicar escritas rastreadas. O novo teste passa pela introdução e chega à partida. Todos os 597 testes HLE passaram. A correção é posterior à versão 0.3.4; o estado de conclusão confirmado anteriormente é mantido.",
      "imageAlt": "Partida de Asterix após a correção dos buffers de vídeo rastreados"
    },
    "jets-independent-audio-streams": {
      "title": "Fluxos separados para música e efeitos; áudio testado novamente",
      "summary": "Numa captura de áudio de 20 segundos do menu, os blocos silenciosos de 10 ms caíram de 92,25% na versão 0.3.4 para zero com a correção. Dois intervalos de combate ativo de 13 segundos também não tiveram esses blocos. As gravações completas incluem silêncio nas transições e após a morte. Fluxos separados substituem a troca de dispositivo, e a recuperação preserva a ordem PCM na fila ativa. Todos os 596 testes HLE passaram. A correção é posterior à versão 0.3.4; não representa outra partida completa nem uma comparação controlada de FPS.",
      "imageAlt": "Combate em Pirate Base durante o teste de áudio de 9 de outubro"
    },
    "jurassic-font-atlas-startup": {
      "title": "Inicialização do atlas de fontes corrigida; primeira fase alcançada",
      "summary": "O commit de desenvolvimento a3d371e corrige a regressão de inicialização introduzida pelo Font HLE. A coleção solicitava U+007F ao criar seu atlas ImGui. Rejeitar esse caractere ausente acionava a asserção CalcGlyphInfo e encerrava CarbonMainThread, enquanto as outras threads continuavam esperando comandos AGC pendentes. Caracteres ausentes agora usam o glifo .notdef da fonte. Ambas as novas inicializações passaram pelo ponto de falha; a primeira fase foi renderizada e o mapa respondeu ao teclado. Todos os 569 testes HLE passaram, incluindo verificações de métricas e renderização de todo o intervalo Latin-1. Este registro documenta a nova verificação da inicialização e da primeira fase.",
      "imageAlt": "Primeira fase de Jurassic Park nos portões do parque após a correção da inicialização do atlas de fontes, renderizada pelo PS5PCEM"
    },
    "yotei-cache-memory": {
      "title": "Custos após a árvore e menos memória de cache",
      "summary": "A execução chega à cena 3D após a árvore, ainda com iluminação e superfícies dos personagens incompletas. A árvore mantém 1,231 FPS; um intervalo posterior apresenta dois quadros em 30 segundos (0,067 FPS). Um quadro de transição leva 198 segundos, sendo 177 para criar pipelines. Quadros posteriores recarregam 1,4–2,6 GiB de texturas. Variantes de shaders agora compartilham dados canônicos do programa; grandes snapshots do cache do driver no Windows usam um arquivo temporário mapeado. Um teste isolado de 256 MiB economiza cerca de 256 MiB de memória privada adicional com arquivos idênticos. Passam 21 testes de cache e três de Vulkan. Não há nova medição de ganho de FPS nem confirmação de controle do personagem.",
      "imageAlt": "Tela de pausa sobre a cena incompleta após a árvore"
    },
    "yotei-color-export-routing": {
      "title": "Máscaras de cor e destinos das saídas",
      "summary": "O renderizador respeita as máscaras de canais do shader e encaminha as saídas compactas para as superfícies corretas, inclusive com espaços entre os slots. Seis testes Vulkan passam: preservação de pixels, diferentes formatos compactados e reutilização do pipeline após mudar a máscara. A mistura em superfícies UNORM compactadas ativas continua sem suporte. Os testes do compilador não mostraram ganho útil e não foram ativados no jogo. A execução registra 1,231 FPS na árvore e chega à cena incompleta seguinte; o controle do personagem permanece sem confirmação.",
      "imageAlt": ""
    },
    "yotei-runtime-image-tables": {
      "title": "Tabelas de texturas em execução e cache em disco recuperado",
      "summary": "As pequenas tabelas indiretas guardam agora os endereços em dados de execução: mover texturas ou alterar colisões de hash não exige por si só outro pipeline. Um teste GPU verifica três passagens corretas com uma compilação; nove verificações Vulkan passam. O processo voltou a gravar o cache após a remoção de cópias redundantes dos testes. As falhas são comunicadas e a gravação é repetida, preservando o cache anterior. Não há novo ganho de FPS nem controle do personagem confirmado; faixas na árvore, iluminação e mistura de cores compactadas continuam pendentes. A repetição apresenta 37 quadros em 30,049 segundos na dificuldade Medium (1,231 FPS), como na medição anterior junto à árvore.",
      "imageAlt": "Menu de dificuldade Medium com tabelas de texturas em execução; as faixas brilhantes da árvore permanecem"
    },
    "yotei-selected-flat-reads": {
      "title": "Menos leituras e menor custo de compilação",
      "summary": "As leituras FLAT escolhem primeiro o buffer, preservando sobreposições, endereços desalinhados e relatórios de falhas. O teste controlado reduz a compilação de 46,55 para 39,36 segundos e o pico de memória privada de 3,96 para 3,37 GB. O ciclo mais lento foi descartado. Os testes Vulkan passam. Não são FPS do jogo; continuam as faixas e a renderização incompleta, sem controlo da personagem confirmado. O runner instalado apresenta 37 fotogramas em 30,046 segundos junto à árvore (1,231 FPS), sem ganho de FPS demonstrado.",
      "imageAlt": "Árvore na seleção de dificuldade; continuam as faixas verticais brilhantes"
    },
    "yotei-compiler-memory-audit": {
      "title": "Primeira compilação e pressão de memória",
      "summary": "A inspeção das threads ativas confirma a compilação pelo driver durante a pausa após a árvore. O módulo compute original leva 59,47 segundos e atinge 7,40 GB de memória privada em um teste isolado. Reutilizar sua entrada de cache leva 14 ms; o cache anterior foi preservado antes de repetir o jogo. A otimização offline de SPIR-V não melhora significativamente este caso. São medições do compilador, não FPS do jogo. As listras na árvore e as cenas posteriores incompletas persistem; o controle do personagem ainda não foi confirmado.",
      "imageAlt": ""
    },
    "yotei-compact-shader-analysis": {
      "title": "Menos memória de shaders; 1,26 FPS junto à árvore",
      "summary": "O IR de diagnóstico não utilizado é libertado durante a execução do fluxo descodificado. Junto à árvore, os arrays adicionais de 648 análises de shaders ocupam zero bytes; o código original e as instruções descodificadas são preservados. O teste apresenta 38 fotogramas em 30,044 segundos (1,26 FPS), dentro do intervalo anterior, sem comprovar um ganho repetível. Passam cinco testes específicos e os testes nativos Vulkan de imagens e materiais. As riscas na árvore persistem e o controlo da personagem não foi confirmado. Runner local e PDB atualizados com cópia de segurança.",
      "imageAlt": ""
    },
    "yotei-sparse-regions-repeat": {
      "title": "Novo teste junto à árvore: 1,23 FPS e limite de memória",
      "summary": "O executável local atualizado apresenta 37 quadros em 30,043 segundos junto à árvore (1,23 FPS), sem ganho demonstrado sobre os 1,26 FPS anteriores. Chega a uma cena 3D incompleta, com compilações iniciais demoradas e mistura de cores compactadas sem suporte. A proteção de diagnóstico encerra o teste após 1158 segundos, perto do limite de memória comprometida do sistema. O controle do personagem continua sem confirmação; a captura mostra falhas de materiais e iluminação.",
      "imageAlt": "Cena após a árvore com materiais e iluminação incompletos"
    },
    "yotei-sparse-material-regions": {
      "title": "Índices de materiais precisos e shaders menores",
      "summary": "A repetição anterior junto à árvore registra 1,26 FPS; persistem as compilações iniciais demoradas e a cena escura seguinte. A busca de texturas mantém agora os índices possíveis após a máscara, sem incluir todos os registros intermediários. Páginas capturadas adjacentes compartilham uma região verificada. Um shader de fragmento de teste com tabela ampla fica 22,8% menor com o mesmo resultado; 12 testes de memória e 26 de sampler passam na validação Vulkan. O novo teste do jogo continua. O ganho de FPS e o controle do personagem ainda não foram confirmados.",
      "imageAlt": ""
    },
    "yotei-integer-material-flat-reads": {
      "title": "Índices inteiros de materiais e leituras de memória verificadas",
      "summary": "A tabela capturada agora resolve 84 texturas 2D válidas em vez de 229 candidatos com falsas imagens em matriz. O jogo passa por esse acesso e revela depois uma leitura FLAT sem suporte. O novo caminho com verificação de endereços passa dez casos Vulkan; 26 casos de samplers também passam. A repetição anterior junto à árvore registra 1,16 FPS, sem aceleração comprovada. A compilação inicial e a pressão de memória ainda causam pausas longas. Persistem falhas de iluminação e o controle do personagem não está confirmado.",
      "imageAlt": ""
    },
    "yotei-checked-material-samplers": {
      "title": "Sampler recuperado; grandes pausas após a árvore persistem",
      "summary": "O teste combinado de sampler e cache registra 1,23 FPS na árvore e cinco quadros em 60 segundos depois (0,083 FPS). O trecho diferente da cena não comprova aceleração. A rejeição original do material foi superada; um acesso posterior à textura continua sem suporte. Passam os testes de índices com sinal e 26 casos Vulkan. Faixas, iluminação incompleta e mistura de cores compactadas seguem pendentes. O controle do personagem não foi alcançado. A compilação está isolada; o runner instalado não mudou.",
      "imageAlt": "Superfícies incompletas de personagens após a árvore"
    },

    "yotei-material-pointer-checks": {
      "title": "Árvore a 1,30 FPS; ponteiros de materiais",
      "summary": "A repetição apresenta 39 quadros em 30 segundos junto à árvore e apenas quatro em 60 segundos na cena escura. A iluminação e os personagens continuam incompletos; o controle não foi confirmado. A reprodução dos dados do shader agora identifica 60 descritores de texturas. Dez testes Vulkan verificam tabelas de materiais e apontam registros incompatíveis realmente selecionados. A validação da correção no jogo continua pendente.",
      "imageAlt": "Personagens incompletos na cena escura após a árvore"
    },
    "yotei-color-content-generations": {
      "title": "Novo teste de cor e correções de cache",
      "summary": "A versão UNORM mede 1,23 FPS na árvore. Uma cena posterior apresenta um quadro em 60 segundos durante uma longa pausa, não uma taxa estável de jogo. Persistem falhas de iluminação, geometria e mistura de cores. As próximas correções de cache e memória passam em sete grupos Vulkan e cinco testes do núcleo; o ganho no jogo e o controle do personagem não foram confirmados.",
      "imageAlt": "Cena escura após a árvore com defeitos gráficos pendentes"
    },
    "yotei-color-transfer-memory": {
      "title": "Transferências de cor compartilhadas; árvore a 1,40 FPS",
      "summary": "Foram removidos os buffers individuais de leitura dos alvos de cor. Brilho e árvore apresentam 42 quadros em 30 segundos: cerca de 1,40 FPS contra 1,26. O histórico do cache difere e não permite atribuir o ganho. As faixas persistem; o filme ilustrado é alcançado, sem confirmação do controle do personagem.",
      "imageAlt": "Seleção de dificuldade na árvore; faixas luminosas persistem"
    },
    "yotei-illustrated-movie-compilation": {
      "title": "Filme ilustrado alcançado; pausas de compilação",
      "summary": "O executável atualizado passa pela árvore e pela cinemática escura até chegar ao filme ilustrado. O controle do personagem ainda não foi confirmado. O novo teste da árvore mantém 1,26 FPS; a reutilização após leituras não demonstra ganho adicional de FPS. Um quadro posterior leva 239,4 segundos, incluindo 234,9 na criação de pipelines de computação. O aumento do cache de texturas coincide com a mudança de cena e não comprova aceleração. Iluminação, faixas e um recurso de pixel shader ausente continuam pendentes.",
      "imageAlt": "Filme ilustrado após a árvore e a cinemática escura; controle do personagem não confirmado"
    },
    "yotei-post-tree-texture-reuse": {
      "title": "Cena após a árvore: compilação e recargas de texturas",
      "summary": "A versão combinada chega a uma cinemática muito escura após a configuração. Um quadro a frio demora 59,3 segundos, incluindo 35,4 para criar pipelines gráficos. Reduzir os caches para limitar a memória provoca vários GiB de uploads de texturas por quadro. Um teste Vulkan separado confirma que leituras de storage images já não invalidam as texturas amostradas. O FPS no gameplay e o controle do personagem continuam sem confirmação; persistem as faixas e um recurso de pixel shader não resolvido.",
      "imageAlt": "Cinemática muito escura após a árvore; controle do personagem não confirmado"
    },
    "yotei-array-layer-coherence": {
      "title": "Coerência das camadas: os detalhes da árvore regressam",
      "summary": "O acompanhamento das superfícies de cor limita-se às camadas selecionadas, evitando que alterações nas vizinhas invalidem o conteúdo na GPU. Os arrays compatíveis atualizam as camadas modificadas na GPU. A árvore registou 1,23 FPS em 30 segundos, contra 1,03 no controlo, com fases de animação e histórico de cache diferentes. A casca voltou a aparecer, mas as riscas brilhantes persistem. O carregamento após a configuração ainda atinge o limite de memória; o controlo da personagem não está confirmado.",
      "imageAlt": "Casca e ramos visíveis com riscas verticais brilhantes"
    },
    "yotei-candidate-visual-check": {
      "title": "Verificação da nova versão: rastros na árvore persistem",
      "summary": "A terceira execução mede 1,30 FPS na árvore com outros limites de cache, mas a imagem apresenta mais rastros. Restaurar o limite de alvos de renderização não corrige o defeito visivelmente. O usuário fecha a execução durante a preparação da cena; a jogabilidade após a cena não é confirmada. Não há ganho de FPS verificado; o executável instalado permanece o de referência até uma comparação visual controlada.",
      "imageAlt": "Verificação da nova versão: rastros na árvore persistem"
    },
    "yotei-post-tree-dynamic-state": {
      "title": "Medições da árvore e reutilização de pipelines gráficos",
      "summary": "Antes da alteração, as medições da árvore ficam em 0,83–0,97 FPS. Duas tentativas de avançar são encerradas deliberadamente perto do limite de memória comprometida do Windows. O desvio de profundidade e as referências stencil dinâmicos eliminam 61 variantes redundantes de uma captura de 1.007 pipelines; os testes de GPU passam. Isso não comprova ganho de FPS durante o jogo, e as faixas luminosas permanecem.",
      "imageAlt": "Árvore na seleção de dificuldade com faixas verticais luminosas ainda visíveis"
    },
    "little-nightmares-saves-performance": {
      "title": "Salvar e carregar verificados; 3,73–4,46 FPS em jogo",
      "summary": "Gravação e redimensionamento de arquivos agora preservam dados reais; continuar após reiniciar carrega o primeiro quarto. HTILE, leituras da GPU agrupadas e quatro threads de cópia resultam em 4,46 FPS junto à mala e 3,73 FPS após movimento em amostras de 30 segundos. O executável instalado corresponde ao medido. Os 5 FPS, materiais corretos e inicialização confiável continuam pendentes; o relatório registra shaders omitidos e falhas intermitentes de memória.",
      "imageAlt": "Six junto à mala no primeiro quarto; iluminação escura e materiais reflexivos incorretos persistem"
    },
    "little-nightmares-gameplay": {
      "title": "Primeira sala alcançada: 2,16 FPS medidos",
      "summary": "Os anéis de computação nativos corrigem a paragem repetível após 510 fotogramas. A escrita adiada revela depois uma falha MallocBinned3 ao iniciar o jogo; um novo teste com escrita imediata permite controlar a personagem e apresenta 3540 fotogramas antes da paragem voluntária. Duas amostras de 30 segundos dão 65 fotogramas cada: 2,16 FPS combinados. O perfil ativa a escrita imediata. Persistem defeitos gráficos e gravações vazias.",
      "imageAlt": "Six com o isqueiro na primeira sala; materiais e iluminação apresentam defeitos"
    },
    "little-nightmares-startup": {
      "title": "Título restaurado após correções de arranque e descritores",
      "summary": "Foram corrigidas importações Trinity e IPMI, eventos gráficos nativos e validação das dimensões de dispatch. BITSET restaura o título e a configuração inicial. Dois arranques chegam ao título; gameplay e estabilidade prolongada não foram verificados. Uma repetição termina após esperar 120 segundos pela thread de renderização na configuração inicial; a estabilidade não foi confirmada.",
      "imageAlt": "Título de Little Nightmares Enhanced Edition e indicação Press X no PS5PCEM"
    },
    "subnautica-performance-repeat-2": {
      "title": "Segunda medição após um novo arranque",
      "summary": "Novo processo, mesmo executável e partida Survival: menu a 15,50 FPS; duas medições de 30 segundos sem pausa e com câmara fixa a 12,70 e 8,50 FPS, 10,60 FPS combinados. Saída 1080p, Speed, caches aquecidas. Não houve paragem de dez segundos nestes intervalos, mas persistem atrasos mais curtos. O arranque anterior deu uma média de 9,52 FPS. É variação entre testes, não uma nova otimização; os 30 FPS continuam por atingir.",
      "imageAlt": "Local nevado da queda e HUD de sobrevivência de Subnautica: Below Zero na medição de 3 de outubro"
    },
    "subnautica-performance-repeat": {
      "title": "Nova medição com o executável atual",
      "summary": "Repetição de 3 de outubro, PPSA02457 v1.022.125: o executável instalado restaura a partida Survival e mostra o local nevado da queda e o HUD. A medição usa a versão atual após as alterações comuns do renderizador para GTA III; esta verificação não acrescenta novas correções. Menu principal: 14,67 FPS. Duas medições de 30 segundos sem pausa e com câmara fixa: 7,27 e 11,77 FPS; 9,52 FPS combinados. A primeira inclui uma paragem de 9,998 segundos. Saída 1080p, predefinição Speed, caches aquecidas. A medição válida anterior foi 7,93 FPS, mas não é uma comparação controlada do ganho. Os 30 FPS continuam por atingir.",
      "imageAlt": "Local nevado da queda e HUD de sobrevivência de Subnautica: Below Zero na medição de 3 de outubro"
    },
    "gta3-startup-reflections": {
      "title": "Término dos vídeos e atualização dos reflexos verdes corrigidos",
      "summary": "O launcher real chega automaticamente ao menu em 139 segundos sem os dois caches ativos do emulador. As limpezas pendentes de buffers e imagens terminam antes das novas faces dos reflexos, eliminando o tom verde e os reflexos verde-neon observados. Condições uniformes com valores atuais e limites verificados removem referências inativas da preparação e do SPIR-V. A cena inicial testada não registra falhas de desenho/computação nem vínculos de armazenamento não resolvidos. Consultas indexadas de recursos e chaves compactas de variantes de shaders reduzem a preparação repetida. Uma amostra inicial com câmera fixa registra 8,27 FPS; 10 FPS seguem sem confirmação. As sombras móveis/duplicadas relatadas e uma chamada rejeitada com apenas um shader de vértices na inicialização continuam em investigação.",
      "imageAlt": "Gameplay inicial de GTA III no executável instalado atualizado após corrigir a inicialização e os reflexos"
    },
    "gta3-renderer-performance": {
      "title": "Correções de cores, reflexos e preparação de recursos",
      "summary": "O executável instalado atualizado chega a Give Me Liberty com controle do personagem. As amostras na posição inicial dão 8.10–8.97 FPS em modo Performance, com Bloom e Motion Blur desativados e Classic Lighting ativado. Análises escalares compartilhadas, cópias de texturas na GPU e menores custos auxiliares acompanham as correções gráficas. O relatório registra ajustes, amostras mais lentas e limites; a jogabilidade completa não foi comprovada.",
      "imageAlt": "Personagem e carro de GTA III na Callahan Bridge após as correções de cores e reflexos"
    },
    "gta3-ngg-gameplay": {
      "title": "Exportações NGG corrigidas; primeira missão e movimento verificados",
      "summary": "O executável instalado chega a Give Me Liberty com mundo, personagem, veículo, HUD e minimapa visíveis. W move o personagem e D muda sua direção. A correção geral de NGG restaura as 32 camadas de correção de cor. A amostra mede 0,97 FPS; persistem superexposição verde, recursos ausentes, falhas e travamentos intermitentes.",
      "imageAlt": "Personagem de GTA III correndo até um carro na Callahan Bridge, com HUD e forte superexposição verde"
    },
    "gta3-ampr-startup": {
      "title": "Importações AMPR resolvidas; ecrã de condições alcançado",
      "summary": "Versão de desenvolvimento de 2 de outubro, PPSA03527 v1.007: foram resolvidas 13 importações AMPR em falta. Dois novos processos chegam ao ecrã legível de condições após premir Cross para avançar do ecrã inicialmente vazio. O ecrã de condições mostra cerca de 30 FPS. O desempenho durante o jogo não foi medido. Jogabilidade, gravações e áudio não foram verificados. Persistem diagnósticos de shaders e emulação incompleta de esperas e contadores.",
      "imageAlt": "Ecrã de condições da Rockstar em GTA III, renderizado pelo PS5PCEM"
    },
    "gta3-pkg-extraction": {
      "title": "Alinhamento NAPS corrigido; pacote totalmente extraído",
      "summary": "São extraídos os 48 ficheiros, incluindo eboot.bin, seis módulos e dois arquivos PAK. As somas dos dois índices PAK coincidem e os 21 testes passam. O arranque foi verificado separadamente."
    },
    "subnautica-startup": {
      title: "Queda na inicialização rastreada até um cabeçalho de shader mal lido",
      summary:
        "As primeiras sessões paravam de vez no mesmo endereço convidado. O leitor de shaders do Unity tomara quatro bytes de dados de malha por um comprimento de string com sinal e escrevera um terminador em memória não mapeada. Corrigir o comportamento dos descritores de arquivo por trás disso levou o título além da inicialização.",
    },
    "subnautica-menu-missing": {
      title: "O menu faltava porque a inicialização do áudio travava",
      summary:
        "O fundo animado já rodava, mas nenhum menu aparecia: a corrotina de inicialização da plataforma havia parado dentro do FMOD, deixando para sempre vazios os serviços que a tela inicial espera. Foram as últimas medições da era 4K antes da mudança para 1080p nativo.",
      imageAlt:
        "Tela de título de Subnautica: Below Zero sem seu menu, renderizada pelo PS5PCEM",
    },
    "subnautica-native-1080p": {
      title: "Saída 1080p nativa e preparação de recursos mais barata",
      summary:
        "A apresentação passou para 1920×1080 nativo, e o caminho gráfico compartilhado deixou de copiar estruturas de instruções decodificadas durante a preparação de recursos e a interpretação escalar. Play, Options e Credits são legíveis; os artefatos de água e iluminação continuam.",
      imageAlt:
        "Menu de Subnautica: Below Zero em 1080p nativo, renderizado pelo PS5PCEM",
    },
    "subnautica-menu-performance": {
      title: "Uma série de reduções no lado da CPU no caminho de desenho compartilhado",
      summary:
        "Preparação de índices, busca de pipelines, snapshots de registradores escalares, sondagem de filas e inicialização da área de trabalho ficaram mais baratas uma a uma, tudo sem condição própria de nenhum título. O menu ficou em torno de 17 FPS — ainda longe da meta de 30 FPS.",
      imageAlt:
        "Menu de Subnautica: Below Zero na compilação de desenvolvimento medida, renderizado pelo PS5PCEM",
    },
    "subnautica-new-game": {
      "title": "Uma nova partida chega à área inicial",
      "summary": "Compilação de desenvolvimento de 1 de outubro, PPSA02457 v1.022.125: o modo Sobrevivência carrega o mundo, reproduz a introdução e mostra o local nevado do acidente com o HUD. As correções impedem escritas antigas da GPU sobre a memória da CPU, leituras repetidas de buffers liberados e o apagamento das cores por passes de profundidade. Este teste não incluiu uma partida completa, recuperação de saves ou verificação da correção do áudio.",
      "imageAlt": "Área inicial nevada de Subnautica: Below Zero com HUD de sobrevivência, capturada no PS5PCEM"
    },
    "subnautica-lighting-baseline": {
      "title": "Teste de iluminação: carregamento ainda instável",
      "summary": "Três testes adicionais da compilação anterior falharam durante o carregamento ou a transição para o mundo, após dois testes anteriores chegarem à jogabilidade. Uma thread pode parar enquanto o áudio continua e a janela fica preta. O registro anterior também confirma que um mip de 1×1 atualizava incorretamente a textura base de 512×512. Essas falhas ficam registradas separadamente do teste bem-sucedido; o carregamento estável ainda não foi confirmado."
    },
    "subnautica-colour-mips": {
      "title": "Amostragem de mips de cor corrigida na GPU",
      "summary": "A busca de texturas residentes agora distingue níveis mip e camadas. Pirâmides de cor completas podem ser montadas na GPU. Um teste RG32F com seis níveis verifica os valores, uma regravação no mesmo quadro e a amostragem sem leituras adicionais para a CPU nem novos uploads de texturas; 128 testes específicos passam. O jogo ainda falha ao carregar, inclusive no modo síncrono e com 8192 entradas de cache. O ganho de FPS no mundo e o resultado final da iluminação ainda não foram verificados."
    },
    "subnautica-windows-stack": {
      "title": "Limites da pilha Windows corrigem o encerramento ao iniciar",
      "summary": "Um exemplo mínimo terminava com 0x40010006 ao emitir diagnósticos Windows na pilha HLE. A troca de pilha atualiza os limites e as saídas do código convidado restauram o estado HLE. Passam as saídas ANSI/Unicode, 8 testes de pilha e 9 da ponte nativa. A versão instalada inicia sem depurador nem redirecionamento de TEMP e restaura a partida. Sem pausa: 7.93 FPS durante 30.02 segundos. Não é uma comparação controlada; 30 FPS, gráficos totalmente corretos e estabilidade prolongada continuam por confirmar.",
      "imageAlt": "Subnautica: Below Zero — Windows stack-boundary fix, 2026-10-02"
    },
    "subnautica-resource-scratch": {
      "title": "Menor custo dos recursos; aviso stencil localizado",
      "summary": "As grandes tabelas de texturas indiretas deixam a pilha das chamadas normais. A recuperação de ponteiros partilha um estado de registos imutável e inicializa apenas a parte necessária do bitmap. Passam 72 testes e verificações Vulkan específicas. Um novo processo restaura a partida: 11.96 FPS durante 30.01 segundos sem pausa. O clima e o aquecimento impedem uma comparação controlada; 30 FPS não foram atingidos. O aviso restante corresponde a uma passagem stencil sem escrita de cor. A correção gráfica completa e a estabilidade prolongada continuam por verificar. Uma análise separada mostra mapeamentos repetidos de 4 MiB sob o bloqueio de memória. Reutilizar páginas físicas já comprometidas e eliminar consultas nativas duplicadas reduz a mediana do microteste em 18%; o ganho no jogo não está comprovado.",
      "imageAlt": "Subnautica: Below Zero — resource preparation build, 2026-10-02"
    },
    "subnautica-descriptor-unmap": {
      "title": "Reutilização de descritores e falhas unmap mais seguras",
      "summary": "Os arrays de descritores são reutilizados: a pilha passa de 753 720 para 56 bytes sem alterar o lote Vulkan. Outro teste corrige falhas unmap que deixavam páginas nativas removidas marcadas como legíveis. Passam 154 testes de renderizador/índice, 29 de memória e 60 de envio, além de Vulkan com 4352 vistas de texturas. O primeiro novo carregamento restaura o mundo; uma cena fixa sem pausa regista 12,03 FPS durante 30,01 segundos. O clima e o aquecimento impedem uma comparação controlada. Um recurso escalar continua por resolver. Não foram verificados 30 FPS, carregamento fiável ou uma partida completa.",
      "imageAlt": "Subnautica: Below Zero — unpaused 12.03 FPS sample, 2026-10-02"
    },
    "subnautica-read-lease": {
      "title": "Pilha de desenho menor e leituras de memória protegidas",
      "summary": "O armazenamento escalar reutilizável reduz a pilha de desenho de 447 424 para 32 640 bytes. Outra falha durante o cálculo de hashes revela uma corrida entre verificar e ler: as cópias e hashes de GPU agora mantêm o mapeamento até terminarem. Passam o teste de libertação concorrente, 34 testes de memória/buffers/índice e 60 de envio. O primeiro teste restaura o mundo guardado com 8,63 FPS durante 30,01 segundos sem pausa. O clima e o aquecimento impedem a comparação direta com os 10,00 FPS anteriores. Um recurso de shader continua por resolver; os 30 FPS e a estabilidade prolongada não estão confirmados. Uma nova tentativa com o mesmo executável volta a falhar durante o carregamento em hash + 0xf0. O teste de leitura protegida passa, mas esta falha observada não está corrigida; o código chamador está a ser investigado.",
      "imageAlt": "Subnautica: Below Zero — guest read lease build, 2026-10-02"
    },
    "subnautica-overlap-world": {
      "title": "Segunda recuperação e medição das sobreposições de buffers",
      "summary": "Um novo processo volta a restaurar o mesmo mundo guardado após a correção da propriedade dos buffers. As consultas indexadas mantêm a ordem de escrita e o limite de 4096 buffers. Uma comparação ABBA em pausa dá 11,93–12,23 FPS no percurso linear e 12,30–12,43 com índice; a pequena diferença não comprova um ganho geral. Outra medição sem pausa, com câmara fixa, conta 300 imagens em 30,01 segundos: 10,00 FPS com clima e gelo variáveis. Passam 154 testes de backend/índice e cinco verificações Vulkan. Os 30 FPS, a estabilidade prolongada e a correção completa dos gráficos continuam por verificar.",
      "imageAlt": "Subnautica: Below Zero — unpaused world, 2026-10-02"
    },
    "subnautica-save-recovery": {
      "title": "O mundo guardado carrega após corrigir a propriedade dos buffers",
      "summary": "Uma cópia de 6 MiB da GPU sobrepunha-se a um objeto corrompido durante o carregamento. A cache acompanha agora a vida das alocações e rejeita resultados antigos quando um endereço é reutilizado. O primeiro teste restaura o mundo nevado e permite andar; ainda não comprova estabilidade prolongada. Passam 29 testes de memória, 60 de envio de comandos e quatro testes Vulkan específicos. Aumentar apenas a cache deu 9,93 → 9,10 FPS na mesma cena em pausa; o limite padrão não muda. Os 30 FPS continuam por atingir.",
      "imageAlt": "Subnautica: Below Zero — recovered world, 2026-10-02"
    },
    "subnautica-save-metadata": {
      "title": "Escrita e metadados corrigidos; carregar o mundo ainda falha",
      "summary": "Guardar normalmente escreve e confirma um arquivo de 213 388 bytes e regressa ao jogo. Um processo novo reconhece a gravação com data e duração corretas, sem aviso de danos. As correções gerais abrangem escritas POSIX e a estrutura completa de parâmetros; passam 52 testes de gravação e ficheiros. Restaurar o mundo ainda encontra corrupção de memória. Uma verificação independente de buffers de comandos libertados passa 60 testes; a sua relação com a falha de carregamento não está comprovada."
    },
    "subnautica-vector-walk": {
      "title": "Menos trabalho na análise CPU; o cenário continua a 7 FPS",
      "summary": "A análise CPU de recursos evita interpretar operações apenas vetoriais, preservando as verificações de dependências e as instruções GPU. Outra correção invalida ambas as palavras das máscaras vetoriais escritas. Passam 71 testes escalares e nove testes GPU. Os percursos isolados demoram 15–36% menos; a última amostra de 30 segundos regista 7,00 FPS, sem um ganho comparativo controlado. Cópias, preparação de recursos e envios continuam dispendiosos. O teclado respeita agora o foco da janela. Falhas de carregamento, uma associação não resolvida e os 30 FPS continuam pendentes.",
      "imageAlt": "Subnautica: Below Zero — 1920×1080 gameplay, 2026-10-02"
    },
    "subnautica-srgb-spans": {
      "title": "Escrita sRGB corrigida; verificações mip reutilizam intervalos",
      "summary": "O G-buffer e a saída final capturados pediam sRGB, mas usavam anexos UNORM, escurecendo as cores quando lidas como sRGB. O renderizador agora codifica as escritas de cor e preserva os bytes codificados na transferência para exibição. Um teste GPU verifica amostragem, alfa e saída com validação Vulkan; 129 testes específicos passam. As verificações mip reutilizam seus intervalos de memória calculados. O relatório registra as execuções do jogo e as limitações restantes. O novo teste chega à área nevada com materiais visivelmente mais claros e regista 9,49 FPS durante 30,05 segundos (referência: 9,13 FPS). As diferenças no clima e nos efeitos impedem confirmar um ganho; os 30 FPS, uma associação escalar não resolvida e as falhas intermitentes de carregamento continuam pendentes.",
      "imageAlt": "Área nevada e interface de sobrevivência de Subnautica Below Zero após corrigir a escrita de cor sRGB"
    },
    "subnautica-mip-coherence": {
      "title": "Memória mip: transferências repetidas removidas",
      "summary": "O registo do jogo revelou dez leituras de níveis RG32F por fotograma (2730 KiB), seguidas de novos envios. A validação distingue agora uma escrita GPU verificada de uma substituição pela CPU. Passam quatro casos Vulkan com níveis lineares/compactados e monitorização de memória, além de 129 testes específicos. Na nova execução, as transferências dos alvos de cor do menu descem a zero: os dez níveis permanecem na GPU. A iluminação escura, as falhas intermitentes de carregamento e a meta de 30 FPS continuam por resolver. A versão chega à cena nevada: 260 fotogramas em 30,01 segundos sem movimento dão 8,66 FPS. Não está demonstrado um ganho global de FPS.",
      "imageAlt": "Local nevado da queda e HUD de Subnautica: Below Zero após a correção mip; a iluminação continua escura"
    },

    "yotei-intro-video": {
      title: "O vídeo de introdução é decodificado e toca",
      summary:
        "As unidades de acesso H.264 que o título entrega à biblioteca de vídeo convidada agora são decodificadas no anfitrião, convertidas de NV12 com coeficientes BT.709 e ritmadas em cerca de uma imagem por intervalo de tela, para que um título que empurra quadros tão rápido quanto são aceitos não queime um filme inteiro em segundos. O quadro do motor atrás do vídeo seguia preto, então foi apenas uma etapa de reprodução.",
      imageAlt:
        "Um quadro de introdução de Ghost of Yōtei, decodificado e apresentado pelo PS5PCEM",
    },
    "yotei-bonus-notices": {
      title: "Da introdução aos avisos de bônus e à calibração de brilho",
      summary:
        "A reprodução da introdução passou a ser contínua a cerca dos 30 FPS nativos do fluxo, e a sessão atravessou o carregamento por streaming dos recursos de menu até o indicador de carregamento, os avisos Digital Deluxe Bonus, Gift of the Northern Star e Pre-order Bonus, e a calibração de brilho — imagem do lobo, instruções, controle deslizante e glifo de confirmação todos legíveis.",
      imageAlt:
        "Tela de calibração de brilho de Ghost of Yōtei com a imagem do lobo, renderizada pelo PS5PCEM",
    },
    "yotei-difficulty": {
      title: "A seleção de dificuldade é desenhada sobre uma cena 3D carregada",
      summary:
        "A composição do menu chegou à seleção de dificuldade desenhada sobre geometria 3D real, com árvores e partes do fundo visíveis e a música do menu audível. Foram necessários vários minutos de introdução e carregamento de cena, e os quadros chegavam a 0,6 FPS.",
      imageAlt:
        "Seleção de dificuldade de Ghost of Yōtei sobre uma cena 3D carregada, renderizada pelo PS5PCEM",
    },
    "yotei-tree-scene": {
      title: "O áudio dos filmes funciona e cenas 3D tardias aparecem",
      summary:
        "Os filmes de introdução ganharam som, começando em sincronia com a trilha em vez de ficarem mudos, depois que o ATRAC9 multicanal passou a ser decodificado como fluxos mono intercalados em disposições de 2 a 36 canais. A sessão chegou a cenas 3D tardias, incluindo a da árvore, a 0,73 FPS, e a sequência de carregamento seguinte perdeu o dispositivo Vulkan.",
      imageAlt: "Cena da árvore de Ghost of Yōtei, renderizada pelo PS5PCEM",
    },
    "yotei-command-writes": {
      title: "As escritas do processador de comandos sobrevivem à releitura diferida",
      summary:
        "Uma escrita explícita do processador de comandos dentro de um buffer de armazenamento em cache podia ser perdida quando um resultado de GPU mais antigo era publicado por cima, porque o caminho de descarga só comparava o endereço base do buffer. Indexar os buffers que se sobrepõem e publicar apenas faixas de escrita comprovadas corrigiu a corrupção de cabeçalho resultante.",
      imageAlt:
        "Cena da árvore de Ghost of Yōtei depois das correções de escrita de comandos, renderizada pelo PS5PCEM",
    },
    "yotei-null-images": {
      title:
        "Texturas totalmente nulas tratadas como não vinculadas, e recuperação de descritores mais rápida",
      summary:
        "Texturas comprovadamente todas zero agora usam semântica de imagem não vinculada em vez de fazer o shader ser rejeitado, e a recuperação escalar de descritores reaproveita valores intermediários dentro de uma chamada — um caso aninhado caiu de 504 leituras para 18 e rodou cerca de 4,6× mais rápido isoladamente. Ainda assim, duas verificações do runner instalado pararam esperando a GPU antes da cena da árvore e foram encerradas de propósito depois do diagnóstico.",
      imageAlt:
        "Aviso Digital Deluxe Bonus de Ghost of Yōtei antes da espera de GPU de 1 de outubro, renderizado pelo PS5PCEM",
    },

    "bhh-startup": {
      title: "Uma espera infinita durante o carregamento, corrigida",
      summary:
        "O título podia parar no primeiro quadro preto ou no meio do carregamento de recursos enquanto seu processo e suas threads de áudio seguiam vivos: a thread de carregamento esperava indefinidamente depois de uma leitura de arquivo retornar erro de entrada/saída. Tratar corretamente as leituras de arquivo vigiadas pela GPU levantou o travamento.",
      imageAlt:
        "Menu principal de Big Helmet Heroes depois da correção da inicialização, renderizado pelo PS5PCEM",
    },
    "bhh-menu": {
      title: "Um menu principal correto, e para onde vai o tempo",
      summary:
        "Com o endereçamento de texturas Gen5 de amostra única, os alvos de renderização em camadas e a ordem dos canais de saída corrigidos, o menu é desenhado direito com seus modelos de personagens, texturas e iluminação. A análise de desempenho situou o custo no backend gráfico do anfitrião — preparação de recursos, cópias da memória convidada para o Vulkan e sincronização — e não na compilação de pipelines.",
      imageAlt:
        "Menu principal de Big Helmet Heroes com modelos de personagens e iluminação, renderizado pelo PS5PCEM",
    },
    "bhh-copies": {
      title:
        "Cópias de blocos mais largas, remoção mais barata e vigilância de páginas agrupada",
      summary:
        "O conversor de layout agora copia uma sequência horizontal completa de 16 bytes sempre que sua equação de endereço prova que esses bytes são contíguos, em vez de mover um pixel por vez. A remoção do cache de buffers deixou de percorrer todas as 4.096 entradas, páginas convidadas vizinhas são vigiadas em grupos, e buffers Vulkan concluídos são reciclados.",
      imageAlt:
        "Cena de tutorial de Big Helmet Heroes depois das otimizações de cópia, renderizada pelo PS5PCEM",
    },
    "bhh-menu-performance-20261010": {
      title: "Menos transferências, com a relva preservada",
      summary: "Teste do menu em 10 de outubro: mediana de 9,4 FPS (9,0–9,5) durante 45 segundos, contra 4,9 antes. Coerência de recursos, leituras GPU limitadas, reutilização de texturas volumétricas e envios assíncronos reduzem trabalho repetido. Foi removida uma regressão intermédia do stencil; a relva densa voltou a aparecer. Os contadores de erros amostrados estão a zero; 15 FPS estáveis e gráficos sem defeitos não estão confirmados.",
      imageAlt: "Menu de Big Helmet Heroes com personagens, texto legível e relva laranja densa",
    },
    "bhh-scalar-history": {
      title: "Contabilidade escalar enxugada, sem ganho de quadros a mostrar",
      summary:
        "Os pontos de verificação de recursos deixaram de carregar histórico de cargas escalares não usado, e a análise escalar completa evita percursos redundantes em visitas para frente. Os casos isolados ficaram 9–45% mais baratos, mas as amostras de jogo comparáveis ficaram praticamente iguais — 157 ms no menu contra 154,5 ms no controle — e o relatório diz isso sem rodeios.",
      imageAlt:
        "Tutorial de Big Helmet Heroes depois da mudança de contabilidade de cargas escalares, renderizado pelo PS5PCEM",
    },

    "quake-playable": {
      title: "Jogável e finalizável",
      summary:
        "O mantenedor confirmou uma partida completa. O trabalho por trás cobriu importações de inicialização e listagens de diretórios, escritas diferidas no G-buffer, amostradores de comparação de profundidade e as leituras de buffers tipados de que dependem os vértices dos modelos e os dados de iluminação. A geometria de NPC ausente voltou.",
      imageAlt: "Tela de título de Quake II, renderizada pelo PS5PCEM",
    },
    "quake-rendering": {
      title: "Renderização reverificada, com picos de 60–70 FPS",
      summary:
        "Uma reverificação como PPSA09477 v1.003 encontrou a iluminação das fases, as texturas, as armas e os NPCs todos visíveis, o que encerra os relatos anteriores de mundo escuro e modelos ausentes. A reutilização de buffers e as limpezas pela GPU reduziram o custo das transferências; cenas mais leves atingem picos de 60–70 FPS enquanto combates carregados seguem mais lentos.",
      imageAlt:
        "Quake II, partida com uma fase iluminada, inimigos visíveis e a arma do jogador, renderizada pelo PS5PCEM",
    },

    "tetris-first-render": {
      title: "O primeiro quadro reconhecível saído do grafo de inicialização",
      summary:
        "595 chamadas de desenho convidadas e 63 despachos de computação se completaram sem uma única chamada rejeitada, produzindo o primeiro quadro de partículas reconhecível. Como o alvo de saída 4K registrado seguia preto, a apresentação recorreu a converter um intermediário de 1920×1080 — uma etapa de renderização inicial, não um menu.",
      imageAlt:
        "O primeiro quadro de partículas reconhecível de Tetris Effect, renderizado pelo PS5PCEM",
    },
    "tetris-license-journey": {
      title: "Tela de licença e seleção de Journey, várias vezes mais rápidas",
      summary:
        "Uma composição traduzida substituiu as substituições 4K especulativas, e publicar preenchimentos lineares de metadados removeu a interface duplicada e a costura vertical. A mediana dos quadros de licença caiu de 235 ms para 159 ms, e os quadros amostrados de Journey de 1127–1276 ms para 318–396 ms. Elementos escuros da interface e uma falha do decodificador convidado continuam.",
    },

    "rita-intro-menu": {
      title: "Introdução da publicadora, menu de título e a cena por trás",
      summary:
        "O título entrou num laço estável de gráficos e áudio a 1920×1080 e desenhou sua sequência animada da publicadora, o menu de título e a cena pós-menu. Essa cena vem de um alvo convidado real de 480×270 levado pela cadeia CRT e de pós-processamento, o que substituiu o antigo ruído em tela cheia.",
      imageAlt:
        "Introdução da publicadora de Mighty Morphin Power Rangers: Rita's Rewind, renderizada pelo PS5PCEM",
    },
    "rita-playable": {
      title: "Jogável e finalizável",
      summary:
        "O mantenedor confirmou uma partida completa em 24 de setembro. A captura mostra o Ranger vermelho na fase de treinamento do Command Center com HUD, barra de vida, objetivos e indicações de botões, todos respondendo ao controle. O caminho de reserva de escalonamento CRT, estreitamente casado, continua necessário na máquina de referência.",
      imageAlt:
        "Rita's Rewind, partida com o Ranger vermelho no Command Center, renderizada pelo PS5PCEM",
    },

    "jets-tutorial": {
      title: "START GAME chega ao tutorial em 4K",
      summary:
        "O conteúdo do título foi resolvido, o registro de recursos AGC se completou, e o laço completo de gráficos, computação e saída se sustentou. START GAME passou da tela de carregamento até um tutorial reconhecível em 3840×2160, e uma sessão sem supervisão seguiu viva além da apresentação 300.",
      imageAlt: "Tutorial de Jets 'n' Guns 2, renderizado pelo PS5PCEM",
    },
    "jets-playable": {
      title: "Jogável e finalizável",
      summary:
        "O mantenedor confirmou uma partida completa. Fases, HUD, pontuação, inimigos e a cena em parallax são todos desenhados corretamente. A análise de um quadro de 70 ms encontrou 18 ms esperando pela GPU em 33 envios, 11 ms em pontos de verificação de recursos e 13 ms preparando 894 buffers convidados.",
      imageAlt:
        "Jets 'n' Guns 2, partida com a nave do jogador, o HUD e a pontuação, renderizada pelo PS5PCEM",
    },
    "jets-audio": {
      title: "O áudio para de se cortar",
      summary:
        "Dois portos de saída ativos disputavam o dispositivo de áudio do anfitrião, desmontando a mixagem e reabrindo o dispositivo várias vezes por quadro. A versão 0.3.2 corrigiu o roteamento; o status existente de jogável e finalizável não foi afetado.",
    },

    "cat-quest-render-fixes": {
      title:
        "Um mundo de cabeça para baixo, texto corrompido e cores trocadas, todos corrigidos",
      summary:
        "O mundo era desenhado de cabeça para baixo enquanto a interface não; a cobertura de fragmentos e as passagens só de estêncil corrompiam o texto dos menus; faltava a interface AGC original de mapeamento de interpolantes, então a arte das aventuras e os cenários usavam saídas de vértice para fragmento erradas; e os formatos de saída registrados eram ignorados, trocando vermelho e azul. Os quatro foram corrigidos.",
      imageAlt:
        "Lista de idiomas de Cat Quest III com texto legível recortado dentro do painel, renderizada pelo PS5PCEM",
    },
    "cat-quest-playable": {
      title: "Jogável e finalizável",
      summary:
        "O mantenedor confirmou uma partida completa. Em paralelo, o trabalho de tradução de shaders por quadro amostrado caiu de cerca de 40 ms para 7 ms e os envios de buffers de uns 125 MiB para 65–75 MiB, levando a ilha inicial de cerca de 148 ms para uma mediana de 124 ms.",
      imageAlt:
        "Cat Quest III, partida na ilha com o HUD, montanhas e mar azul, renderizada pelo PS5PCEM",
    },

    "precinct-title-menu": {
      title: "Os dois filmes de introdução, o menu de título e um primeiro quadro de jogo",
      summary:
        "O grafo convidado de seis imagens se ligou, os plug-ins do Unity iniciaram, e os dois filmes de introdução tocaram em 4K sincronizado com som estéreo antes de aparecerem a arte do título e uma confirmação NEW GAME legível. Uma sessão anterior protegida chegou ao aviso de Cruz e produziu a primeira imagem de jogo verificada no motor.",
      imageAlt:
        "The Precinct, menu de título com a confirmação NEW GAME, renderizado pelo PS5PCEM",
    },
    "sarah-playable": {
      title: "Jogável e finalizável no limite de quadros",
      summary:
        "Partida completa confirmada, com o menu de título e a primeira cena mantendo o limite de 60 FPS — 5.280 apresentações em 90 segundos. O carregamento exigiu primeiro restaurar eboot.bin e sce_module/libc.prx das cópias que o patcher de eboot da própria cópia deixou depois de truncar os dois.",
      imageAlt:
        "Dreaming Sarah, cena de floresta com um NPC, renderizada pelo PS5PCEM",
    },
    "terminator-playable": {
      title: "Jogável e finalizável",
      summary:
        "Terminado sem problemas relatados. Fundos, personagens, HUD, texturas e cores são todos corretos, e os quadros de inicialização aquecidos medem 22–65 ms. O alfa das texturas, a ordem dos canais e a amostragem sRGB preservam o equilíbrio de cores pretendido.",
      imageAlt:
        "Terminator 2D, partida com o personagem, o HUD e uma cena no deserto, renderizada pelo PS5PCEM",
    },
    "asterix-playable": {
      title: "Jogável e finalizável",
      summary:
        "Partida completa confirmada a 28–31 ms por quadro, com uma sessão de desenvolvimento de 3.000 apresentações sem envios rejeitados. A composição em tela cheia permanece residente na GPU, e a saída preserva a orientação da janela convidada sem passar pela memória do anfitrião.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partida com o HUD e uma placa GO, renderizada pelo PS5PCEM",
    },
    "jurassic-playable": {
      title: "Jogável e finalizável",
      summary:
        "Partida completa confirmada. A renderização na inicialização foi restaurada junto com o logotipo do título, o pedido de confirmação, as capas da coleção e a prévia animada. Percorrer as prévias ainda pode esgotar um conjunto de descritores de mídia, após o que as prévias seguintes congelam.",
      imageAlt:
        "Tela de seleção de Jurassic Park Classic Games Collection com capas, renderizada pelo PS5PCEM",
    },
    "reanimal-title-menu": {
      title: "Um menu de título animado em 4K, sem seus rótulos",
      summary:
        "Os módulos nativos e de firmware foram resolvidos, a sequência do logotipo da empresa tocou, e o menu de título animado em 3840×2160 se sustentou com seu fundo de boia, logotipo, reflexos da água e aviso SELECT visíveis. Os rótulos centrais seguem sendo apenas pequenas marcas vermelhas, então a navegação nunca foi verificada.",
      imageAlt:
        "Menu de título animado de REANIMAL com rótulos incompletos, renderizado pelo PS5PCEM",
    },
    "propagation-bootstrap": {
      title: "Inicialização do Unreal até o primeiro envio",
      summary:
        "O pacote de 8,8 GiB foi montado, a inicialização de ICU e da configuração se completou, o arquivo global de shaders pré-compilado foi aberto, os shaders AGC foram criados, e o primeiro buffer de comandos foi enviado. A sessão é anterior aos construtores de pacotes de sincronização atuais e precisa ser repetida.",
    },
    "pistol-whip-modules": {
      title: "Os módulos de VR carregam, os arquivos do Unity começam a carregar",
      summary:
        "O plug-in nativo de PS VR2 e o módulo Burst foram ambos carregados, e o título começou a carregar seus arquivos de dados do Unity. Avançar mais depende de suporte a headset, rastreamento e OpenXR no anfitrião, que o projeto adiou de propósito.",
    },
  },
};

export default pt;

/* ---------------------------------------------------------------------------
   Plain words for the terms this trade takes for granted.

   The site sells to two readers at once. One of them installs LED for a
   living and reads a pitch figure the way you read a price. The other runs a
   shop, a church or a council department, has never bought a display, and
   meets "P2.6" for the first time on this page.

   Nothing here replaces the technical copy — the tables and the spec rows
   keep every figure exactly as the manufacturer publishes it. This file is
   the layer underneath: the one-sentence answer to "what does that word
   actually mean", written for someone who has never bought a screen, and
   attached to the term wherever it appears.

   Rules for writing an entry:
   - No other jargon inside the definition. If a definition needs a second
     term explained, the definition is wrong.
   - Lead with the everyday consequence, not the physics. The reader wants to
     know what it changes for them, not how a diode works.
   - One or two sentences. This is a margin note, not a section.
   --------------------------------------------------------------------------- */

export type GlossaryEntry = {
  /** The term as it is shown in the little panel's heading. */
  term: string;
  /** The plain answer. No jargon, no figures the reader has to rank. */
  plain: string;
};

const en: Record<string, GlossaryEntry> = {
  pitch: {
    term: "Pixel pitch",
    plain:
      "How tightly the little lights are packed. The tighter they are, the closer someone can stand before the picture starts to look like dots instead of a picture. A screen people walk right up to needs a tight one; a screen read from across a road does not.",
  },
  nits: {
    term: "Nits",
    plain:
      "How bright the screen is. Your television at home is about 300. A screen facing direct sunlight needs tens of times more than that, or it simply looks blank at midday.",
  },
  cabinet: {
    term: "Cabinet",
    plain:
      "One box of screen. A wall is built from a grid of them bolted together, the way a tiled floor is built from tiles. The size of the wall is just how many you put side by side.",
  },
  module: {
    term: "Module",
    plain:
      "The smaller tile that sits inside a cabinet and actually lights up. If part of a screen fails, this is the piece that gets swapped — not the whole wall.",
  },
  ip: {
    term: "IP rating",
    plain:
      "How well the screen is sealed against dust and water. Two digits: the first is dust, the second is water. A screen that lives outdoors in Portuguese coastal air needs a high one, because salt gets into anything that is not properly closed.",
  },
  refresh: {
    term: "Refresh rate",
    plain:
      "How many times a second the screen redraws itself. Your eye never notices, but a camera does: too low and the screen shows dark bands on video. It matters if the screen will ever be filmed or televised.",
  },
  cms: {
    term: "CMS",
    plain:
      "The website you log into to change what the screen shows. You upload the image or video, choose when it plays, and the screen updates by itself. No one has to go to the site.",
  },
  calibration: {
    term: "Calibration",
    plain:
      "Tuning every part of the finished wall so it shows one even colour instead of a patchwork of slightly different panels. It is done on site, under the light the screen will actually live in.",
  },
  commissioning: {
    term: "Commissioning",
    plain:
      "The hand-over step. The screen is tested, tuned and signed off as working, you are shown how to run it, and you are given the paperwork for what was actually built.",
  },
  dooh: {
    term: "DOOH",
    plain:
      "Digital out-of-home — advertising screens in public places. Roadside, transport hubs, shopping centres. If you are selling the screen time to advertisers rather than using it yourself, this is the category.",
  },
};

const pt: Record<string, GlossaryEntry> = {
  pitch: {
    term: "Pixel pitch",
    plain:
      "O quão juntas estão as luzinhas. Quanto mais juntas, mais perto alguém pode estar antes de a imagem começar a parecer pontos em vez de uma imagem. Um ecrã ao qual as pessoas chegam perto precisa de um valor baixo; um ecrã lido do outro lado da estrada não precisa.",
  },
  nits: {
    term: "Nits",
    plain:
      "O brilho do ecrã. A televisão lá de casa anda nos 300. Um ecrã virado ao sol direto precisa de dezenas de vezes mais do que isso, ou ao meio-dia fica simplesmente a branco.",
  },
  cabinet: {
    term: "Cabinete",
    plain:
      "Uma caixa de ecrã. Uma parede é feita de uma grelha destas aparafusadas umas às outras, como um chão feito de mosaicos. O tamanho da parede é só quantas se põem lado a lado.",
  },
  module: {
    term: "Módulo",
    plain:
      "O mosaico mais pequeno que vai dentro de um cabinete e que acende de facto. Se uma parte do ecrã avariar, é esta peça que se troca — não a parede inteira.",
  },
  ip: {
    term: "Grau IP",
    plain:
      "O quão bem o ecrã está vedado contra pó e água. Dois dígitos: o primeiro é o pó, o segundo é a água. Um ecrã que vive na rua, no ar salgado do litoral português, precisa de um grau alto, porque o sal entra em tudo o que não esteja bem fechado.",
  },
  refresh: {
    term: "Taxa de atualização",
    plain:
      "Quantas vezes por segundo o ecrã se volta a desenhar. O olho nunca dá por isso, mas uma câmara dá: se for baixa, o ecrã aparece com bandas escuras no vídeo. Conta se o ecrã alguma vez for filmado ou televisionado.",
  },
  cms: {
    term: "CMS",
    plain:
      "O site onde entra para mudar o que o ecrã mostra. Carrega a imagem ou o vídeo, escolhe quando passa, e o ecrã atualiza-se sozinho. Não é preciso ninguém ir ao local.",
  },
  calibration: {
    term: "Calibração",
    plain:
      "Afinar toda a parede acabada para que mostre uma cor uniforme em vez de uma manta de painéis ligeiramente diferentes. É feita no local, sob a luz em que o ecrã vai mesmo viver.",
  },
  commissioning: {
    term: "Comissionamento",
    plain:
      "O passo da entrega. O ecrã é testado, afinado e dado como a funcionar, mostramos-lhe como o operar, e recebe a documentação do que foi realmente construído.",
  },
  dooh: {
    term: "DOOH",
    plain:
      "Digital out-of-home — ecrãs de publicidade em espaços públicos. Beira de estrada, interfaces de transportes, centros comerciais. Se vai vender o tempo de ecrã a anunciantes em vez de o usar para si, é esta a categoria.",
  },
};

export const glossaryByLocale = { en, pt };

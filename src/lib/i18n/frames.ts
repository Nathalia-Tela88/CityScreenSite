/* ---------------------------------------------------------------------------
   Captions for the manufacturer product frames, English and European
   Portuguese.

   SOURCE OF TRUTH — read before editing.

   Every caption below describes what is actually drawn in the frame it sits
   under, and every figure quoted in one is printed on that same frame by the
   manufacturer. Nothing here is inferred, averaged or carried across from a
   sibling series.

   That rule is the whole point of this file. The frames are LAMPRO and
   Unilumin sales artwork: they are persuasive by design, and it would be easy
   to write a caption that sounds like the datasheet without being the
   datasheet. So where a frame shows a figure the caption repeats it verbatim
   with the manufacturer's own qualifier attached — "on LSK2.8", "P2.6",
   "optional" — and where a frame shows only a photograph the caption says what
   the photograph shows and stops.

   The ordering is the manufacturer's own: frame 1 of each series is the
   presentation shot, the one a client should meet the product on, and the
   frames after it are the supporting detail in the sequence the source deck
   used.

   Frames carry no spec table of their own. Anything a buyer would specify
   against still belongs in lib/i18n/series.ts, which is checked against the
   published datasheet; a caption is a description of a picture, not a source
   of numbers to quote.
   --------------------------------------------------------------------------- */

export type FrameCopy = {
  /** Short label, set as the frame's heading. */
  title: string;
  /** One or two sentences on what the frame shows. The technical reading. */
  body: string;
  /**
   * The same frame for a client who does not buy LED for a living: a short
   * heading and one plain sentence, no part names, units or ratings. It may
   * say less than `body`, never more — it is a summary of the caption, held
   * to the same source rule as everything else in this file.
   */
  plainTitle: string;
  plain: string;
};

const en: Record<string, FrameCopy[]> = {
  /* --- Professional ----------------------------------------------------- */
  lmini: [
    {
      title: "Cabinet and wall",
      body: "The LMini panel shown against an assembled wall, with a module lifted clear and the wall-mount bracket behind it. The front face carries no visible fixings — modules are drawn off the front, so the cabinet can sit hard against structure.",
      plainTitle: "The panel",
      plain: "A slim indoor screen that sits flat against the wall, with the modules taken off from the front.",
    },
    {
      title: "Contrast in a lit room",
      body: "Unilumin rates the surface at 10,000:1 with a super-black background, ultra-low moiré, ultra-low reflectance and ultra-low touch trace. The frame shows the panel in a furnished room rather than a dark hall, which is where those four properties are actually noticed.",
      plainTitle: "Deep, true blacks",
      plain: "Very high contrast and almost no glare, so the picture stays sharp even in a bright room.",
    },
    {
      title: "Installed in a meeting space",
      body: "A room-scale install with the cabinet, mount and module exploded in the foreground. Unilumin marks the exploded detail as an optional function rather than standard supply.",
      plainTitle: "In a meeting room",
      plain: "How an LMini wall looks in a real meeting room.",
    },
  ],
  "lmini-p": [
    {
      title: "Cabinet, front and rear",
      body: "The LMini P panel with its rear face alongside: a die-cast housing with a recessed heat-sink field and no protruding fixings.",
      plainTitle: "The panel",
      plain: "A slim, sturdy indoor panel with a clean, closed back.",
    },
    {
      title: "EBL optical stack",
      body: "Unilumin's EBL multilayer optical processing and Bonding Mixed algorithm. Rated 10,000:1 super-high contrast with a deep black background, low moiré, low reflectance and low touch trace.",
      plainTitle: "A sharper picture",
      plain: "Special layers on the screen give deeper blacks and cut out reflections and patterning.",
    },
    {
      title: "Multiple protection",
      body: "The module is rated moisture-proof, dust-proof, anti-static and anti-collision. The frame shows the same panel under an electrostatic discharge and under running water.",
      plainTitle: "Built to be tough",
      plain: "Protected against damp, dust, static and knocks.",
    },
    {
      title: "Highly integrated 3-in-1",
      body: "Mask, frame and rear housing shown apart. The three parts assemble into one serviceable unit rather than stacking as separate sub-assemblies.",
      plainTitle: "Fewer parts",
      plain: "Three parts combined into one, so it is simpler to install and repair.",
    },
  ],
  lhp: [
    {
      title: "Cabinet and wall",
      body: "An LHP cabinet drawn clear of an assembled wall, showing the slim profile and the full-height side rails the panels lock to.",
      plainTitle: "The panel",
      plain: "A thin indoor panel that locks neatly into a larger video wall.",
    },
    {
      title: "2-in-1 module and wireless connect",
      body: "Left, the 2-in-1 module design with the receiving card carried on the module itself. Right, the wireless connection between module and cabinet — no ribbon cable across the joint.",
      plainTitle: "No loose cables",
      plain: "The electronics sit inside each module and connect without cables, so there is less to go wrong.",
    },
    {
      title: "Flexible cabinet, creative shapes",
      body: "Semi-cabinet options splice freely with standard cabinets. Unilumin publishes a concave angle range of 4°, 6° and 8° on a single cabinet and up to 18° between cabinets, which is what makes the corner and curved builds on the right possible.",
      plainTitle: "Curves and corners",
      plain: "Panels can be angled to build curved walls and corners, not just flat screens.",
    },
    {
      title: "Anti-moisture and impact protection",
      body: "A conformal coating against moisture and a lamp-protection layer against knocks. Unilumin lists both as optional rather than fitted as standard.",
      plainTitle: "Extra protection",
      plain: "Optional coatings protect the screen from damp and knocks.",
    },
    {
      title: "Cabinet profile",
      body: "The LHP cabinet front-on, with the side rail and its connector openings visible along the right edge.",
      plainTitle: "Seen from the front",
      plain: "The panel front-on, showing how thin its edge is.",
    },
    {
      title: "Exploded",
      body: "The module face, the receiving card and the cast cabinet shown apart: the card is carried with the module rather than wired into the cabinet, which is the 2-in-1 design shown above.",
      plainTitle: "What's inside",
      plain: "The panel taken apart into its few main parts.",
    },
    {
      title: "Module drawn off",
      body: "A module lifted clear of an assembled cabinet, exposing the card and the cabinet interior behind it.",
      plainTitle: "Easy repairs",
      plain: "One section comes off on its own, without taking the wall apart.",
    },
    {
      title: "Corner build",
      body: "Two cabinets meeting at a right-angle corner, the face continuing round the edge.",
      plainTitle: "Around a corner",
      plain: "Two panels meet at a corner and the picture carries on around it.",
    },
    {
      title: "Curved build",
      body: "Cabinets run as a continuous concave curve.",
      plainTitle: "A curved wall",
      plain: "Panels set side by side in a smooth curve.",
    },
  ],

  /* --- Commercial -------------------------------------------------------- */
  "bnx-ii": [
    {
      title: "Cabinet, front and rear",
      body: "The BNXⅡ cabinet with its service side alongside. The rear carries the power and data spine down the centre and the handles either side of it.",
      plainTitle: "The panel",
      plain: "The front of the panel, and the back where the power and handles are.",
    },
    {
      title: "Wireless connection",
      body: "An integrated connector between cabinets and a hidden wiring design: the joint carries power and signal without a loose loom across the back of the wall.",
      plainTitle: "Clean connections",
      plain: "Panels plug straight into each other, so there are no loose cables behind the wall.",
    },
    {
      title: "Front and rear maintenance",
      body: "Modules come off the front with a vacuum tool, and the cabinet also supports rear maintenance where there is access. Shown in both vertical and rotated orientations.",
      plainTitle: "Easy to service",
      plain: "Parts can be changed from the front or the back, whichever is easier on site.",
    },
    {
      title: "Shapes it builds",
      body: "The formats the cabinet is published for: round-corner and square cylinders, hanging and mixed splicing, 90° right angles, and concave and convex runs.",
      plainTitle: "Shapes you can build",
      plain: "Columns, corners, curves and hanging screens, all from the same panel.",
    },
    {
      title: "Cabinet formats",
      body: "The cabinet in the landscape, square, wide and portrait formats it is drawn in. The renders are not to a common scale, so read them as shapes, not as relative sizes.",
      plainTitle: "Panel sizes",
      plain: "The panel comes in several shapes, from square to wide to tall.",
    },
  ],
  "u-natural": [
    {
      title: "Surface finishes",
      body: "U-Natural is a decorative texture screen — the panel face is finished as stone or timber and reads as an architectural surface when it is not lit.",
      plainTitle: "Looks like stone or wood",
      plain: "When it is switched off, the screen looks like a stone or timber wall.",
    },
    {
      title: "Seamless mapping",
      body: "The texture pattern is customisable and maps continuously across the joins, so a wall reads as one surface rather than as tiles.",
      plainTitle: "No visible joins",
      plain: "The pattern runs across the panels, so the wall looks like one surface.",
    },
    {
      title: "Panel construction",
      body: "The layer stack Unilumin publishes for the panel: a protective coating over a nano-optical film over the COB/MIP EBL emitting layer.",
      plainTitle: "How it's made",
      plain: "The protective layers that sit on top of the light-emitting surface.",
    },
  ],

  /* --- Rental ------------------------------------------------------------ */
  lrs: [
    {
      title: "Cabinet, two formats",
      body: "The LRS cabinet in both the square and the tall format, rear face out. Quick-lock latches sit on every edge and the control box pulls from the centre.",
      plainTitle: "The panel",
      plain: "A rental panel in two sizes, made to go up and come down quickly.",
    },
    {
      title: "Exploded",
      body: "Modules, the cast frame and the removable control box shown apart. Each of the three comes out independently, which is what keeps a failed part from taking the cabinet out of service.",
      plainTitle: "Parts that swap out",
      plain: "Each part comes out on its own, so one fault does not stop the show.",
    },
    {
      title: "Service side and face",
      body: "The rear service side beside the lit face. Every latch, handle and connector a crew touches is on the side away from the audience.",
      plainTitle: "Back and front",
      plain: "Everything the crew handles is at the back, out of the audience's sight.",
    },
    {
      title: "Stacked and flown",
      body: "The same cabinet ground-stacked on a support frame and hung as a flown wall.",
      plainTitle: "On the ground or hung",
      plain: "It can stand on the floor or hang from a rig.",
    },
  ],
  "rn-ii": [
    {
      title: "Cabinet, front and rear",
      body: "The RNⅡ cabinet with the lit face behind it. Curved carry handles, a central power and signal spine, and corner rigging points.",
      plainTitle: "The panel",
      plain: "A rental panel with carry handles and hanging points for the rig.",
    },
    {
      title: "U-shield lamp protection",
      body: "Unilumin's U-shield packaging. On P2.6 the manufacturer rates the lamp as three to four times stronger than a regular SMD1515 — the claim is made for that pitch, not across the series.",
      plainTitle: "Tougher lights",
      plain: "A protective layer makes the tiny LEDs much harder to damage.",
    },
    {
      title: "Exploded",
      body: "Modules, frame and control box apart. The green latch points mark what a crew releases by hand without a tool.",
      plainTitle: "No tools needed",
      plain: "The green points release by hand.",
    },
    {
      title: "Creative builds",
      body: "Right angles, closed cubes and mixed splicing off the same cabinet, with the hinge detail that allows 0°, ±60° and ±90° between panels.",
      plainTitle: "Creative shapes",
      plain: "Corners, cubes and mixed shapes from the same panel.",
    },
  ],
  lrm: [
    {
      title: "Cabinet, front and rear",
      body: "The LRM cabinet with the lit face alongside. The rear is an open cast frame with the fan field and the central control spine visible.",
      plainTitle: "The panel",
      plain: "A rental panel seen from the back and the front.",
    },
    {
      title: "Weight per cabinet",
      body: "LAMPRO publishes 7.5 kg for the 500 × 500 mm cabinet at 81 mm deep, and 13.5 kg for the 500 × 1000 mm. On a touring wall that figure sets the truck count and the crew size as much as the pixel pitch does.",
      plainTitle: "Light to carry",
      plain: "Lighter panels mean fewer people and fewer trucks for each event.",
    },
    {
      title: "Multiple splicing",
      body: "Flat runs, corner builds and curved sections off the same cabinet.",
      plainTitle: "Many layouts",
      plain: "Flat, corner and curved walls from the same panel.",
    },
    {
      title: "Heat dissipation",
      body: "Airflow through the rear frame: the fan field draws across the module backs and exhausts through the central spine.",
      plainTitle: "Keeps cool",
      plain: "Built-in fans carry the heat away from the screen.",
    },
  ],
  "lrm-pro": [
    {
      title: "Cabinet, front and rear",
      body: "The LRM Pro cabinet with the lit face alongside. A single pull handle sits on the top edge and the quick-locks run down both sides.",
      plainTitle: "The panel",
      plain: "A rental panel with a carry handle and quick locks on every side.",
    },
    {
      title: "Brightness and refresh",
      body: "LAMPRO publishes 700 nits indoor and 4,000–4,500 nits outdoor for this series, at a 7,860 Hz refresh rate. The two brightness figures are separate variants, not a range one panel covers.",
      plainTitle: "Indoor and outdoor",
      plain: "Indoor and outdoor versions, both with a steady picture on camera.",
    },
    {
      title: "Splicing patterns",
      body: "Left-right splicing and cross splicing shown on the rear face — the cabinet locks on all four edges, so a run does not have to be rectangular.",
      plainTitle: "Joins any way",
      plain: "Panels lock on all four sides, so a wall does not have to be a rectangle.",
    },
    {
      title: "Exploded",
      body: "Module, control box and frame apart, with the curved-face variant on the left showing how the module bank sits against a bent frame.",
      plainTitle: "What's inside",
      plain: "The panel taken apart, including a curved version.",
    },
  ],

  /* --- DOOH -------------------------------------------------------------- */
  "lx-ii-pro": [
    {
      title: "Cabinet, front and rear",
      body: "The LXⅡ Pro outdoor cabinet with its sealed rear housing alongside.",
      plainTitle: "The panel",
      plain: "An outdoor panel with a sealed back.",
    },
    {
      title: "Heat dissipation and coatings",
      body: "The cast rear acts as the heat sink. LAMPRO publishes anti-oxidation, anti-acid, anti-corrosion and anti-salt treatment on it, which is what a coastal or roadside site actually eats through.",
      plainTitle: "Stays cool, resists rust",
      plain: "The back draws heat away and is treated against rust, salt and pollution.",
    },
    {
      title: "Weather and fire",
      body: "Waterproof and dustproof against driven sand and pollen, and a fire-resistant design. Both are shown as the manufacturer tests them rather than as a rating badge.",
      plainTitle: "Rain, dust and fire",
      plain: "Sealed against rain and dust, and designed to resist fire.",
    },
    {
      title: "Corner formats",
      body: "90° right-angle and 90° round-corner builds, with the cabinet arrangement behind each. These are the formats the naked-eye 3D sites are built from.",
      plainTitle: "Corner screens",
      plain: "Corner and curved builds, the kind used for 3D billboard effects.",
    },
  ],
  "ls-pro": [
    {
      title: "Cabinet, front and rear",
      body: "The LS Pro outdoor cabinet with the service side alongside.",
      plainTitle: "The panel",
      plain: "An outdoor panel seen from the front and the back.",
    },
    {
      title: "Surface",
      body: "The lit face at full output. An outdoor media wall is specified on how it holds up against daylight behind it, not on how it looks in a dark hall.",
      plainTitle: "Clear in daylight",
      plain: "Built to stay readable with daylight behind it.",
    },
    {
      title: "Structural test results",
      body: "LAMPRO publishes the cabinet against a 150 km/h wind requirement with a result of 200 km/h or better, a 33% margin; and against a 20 kN/m² compressive requirement with a result of 33 kN/m², a 65% margin.",
      plainTitle: "Strong in wind",
      plain: "Tested to withstand winds of 200 km/h or more.",
    },
    {
      title: "IP67 module",
      body: "The module itself is sealed to IP67 — the rating is on the module, so a breach of the cabinet does not put water straight onto the lamps.",
      plainTitle: "Waterproof inside",
      plain: "Each module is waterproof on its own, not just the outer box.",
    },
    {
      title: "Horizontal control box",
      body: "The control box mounts horizontally and can be operated from the front or the rear, which is what decides whether a pole-mounted sign needs rear access at all.",
      plainTitle: "Easy access",
      plain: "The control box can be reached from the front or the back.",
    },
  ],
  lst: [
    {
      title: "Cabinet",
      body: "The LST outdoor cabinet. The frame carries an Intertek verification mark.",
      plainTitle: "The panel",
      plain: "An outdoor panel carrying an Intertek verification mark.",
    },
    {
      title: "Lamp and module construction",
      body: "Gold wire lamps, which the manufacturer rates at 40% higher stability than copper wire; a die-cast aluminium module for fire prevention; and the module and cabinet assembly the strength claim rests on.",
      plainTitle: "Built to last",
      plain: "Higher-grade LEDs and a metal body for reliability and fire safety.",
    },
    {
      title: "Ingress protection",
      body: "IP66 at the front and IP65 at the rear, shown under the manufacturer's own water test.",
      plainTitle: "Weatherproof",
      plain: "Sealed against rain and dust, front and back.",
    },
    {
      title: "Published performance",
      body: "7,500–10,000 nits brightness, 7,680 Hz refresh, contrast to a maximum of 40,000:1 and 14-bit greyscale, across P4.44, P6.67, P8 and P10.",
      plainTitle: "Very bright",
      plain: "Very bright, with a steady picture and deep contrast.",
    },
    {
      title: "Installed",
      body: "Roadside, rooftop and building-mounted installs of the same series.",
      plainTitle: "In use",
      plain: "Real installations by the road and on buildings.",
    },
  ],
  lsk: [
    {
      title: "Cabinet",
      body: "The LSK outdoor cabinet, front and rear.",
      plainTitle: "The panel",
      plain: "An outdoor panel, front and back.",
    },
    {
      title: "Seamless splicing",
      body: "The series against a conventional display: the join between cabinets is what a large outdoor wall is judged on, because it is the one artefact that does not disappear with viewing distance.",
      plainTitle: "Less visible joins",
      plain: "The joins between panels show far less than on a conventional screen.",
    },
    {
      title: "Viewing angle",
      body: "180° horizontal and 160° vertical. The manufacturer publishes these figures on LSK2.8 specifically.",
      plainTitle: "Wide viewing angle",
      plain: "The picture can be seen clearly from almost any angle.",
    },
    {
      title: "Weather",
      body: "A stadium install under rain — the condition an outdoor sports screen is actually specified against.",
      plainTitle: "Works in the rain",
      plain: "A stadium screen running in the rain.",
    },
    {
      title: "Convection cooling",
      body: "Airflow through the cabinet interior. There is no fan in the path, so there is no fan to fail and nothing drawing dust through the housing.",
      plainTitle: "No fans needed",
      plain: "Cooled by natural airflow, so there are no fans to break or pull in dust.",
    },
    {
      title: "Installed",
      body: "Roadside and building-mounted installs of the same series.",
      plainTitle: "In use",
      plain: "Real installations by the road and on buildings.",
    },
  ],
};

const pt: Record<string, FrameCopy[]> = {
  /* --- Profissional ------------------------------------------------------ */
  lmini: [
    {
      title: "Cabinete e parede",
      body: "O painel LMini visto contra uma parede montada, com um módulo afastado e o suporte de parede atrás. A face frontal não tem fixações à vista — os módulos saem pela frente, pelo que o cabinete pode encostar à estrutura.",
      plainTitle: "O painel",
      plain: "Um ecrã interior fino que fica rente à parede; os módulos retiram-se pela frente.",
    },
    {
      title: "Contraste numa sala iluminada",
      body: "A Unilumin classifica a superfície em 10 000:1, com fundo super preto, moiré ultrabaixo, refletância ultrabaixa e marca de toque ultrabaixa. A imagem mostra o painel numa sala mobilada e não num pavilhão às escuras, que é onde essas quatro propriedades se notam.",
      plainTitle: "Pretos profundos",
      plain: "Contraste muito alto e quase sem reflexos, para uma imagem nítida mesmo numa sala iluminada.",
    },
    {
      title: "Instalado numa sala de reuniões",
      body: "Uma instalação à escala da sala, com cabinete, suporte e módulo separados em primeiro plano. A Unilumin assinala este detalhe como função opcional e não como fornecimento de série.",
      plainTitle: "Numa sala de reuniões",
      plain: "O aspeto de uma parede LMini numa sala de reuniões real.",
    },
  ],
  "lmini-p": [
    {
      title: "Cabinete, frente e verso",
      body: "O painel LMini P com a face traseira ao lado: um corpo em fundição com campo de dissipação embutido e sem fixações salientes.",
      plainTitle: "O painel",
      plain: "Um painel interior fino e robusto, com a traseira fechada e limpa.",
    },
    {
      title: "Conjunto ótico EBL",
      body: "Processamento ótico multicamada EBL e algoritmo Bonding Mixed da Unilumin. Classificado em 10 000:1 de contraste, com fundo preto profundo, moiré baixo, refletância baixa e marca de toque baixa.",
      plainTitle: "Imagem mais nítida",
      plain: "Camadas especiais no ecrã dão pretos mais profundos e evitam reflexos e padrões indesejados.",
    },
    {
      title: "Proteção múltipla",
      body: "O módulo é classificado como resistente à humidade, ao pó, à eletricidade estática e ao impacto. A imagem mostra o mesmo painel sob descarga eletrostática e sob água corrente.",
      plainTitle: "Feito para durar",
      plain: "Protegido contra humidade, pó, eletricidade estática e pancadas.",
    },
    {
      title: "Design 3-em-1 integrado",
      body: "Máscara, estrutura e corpo traseiro mostrados separados. As três peças montam numa unidade única com manutenção própria, em vez de se empilharem como subconjuntos separados.",
      plainTitle: "Menos peças",
      plain: "Três peças juntas numa só, mais simples de instalar e de reparar.",
    },
  ],
  lhp: [
    {
      title: "Cabinete e parede",
      body: "Um cabinete LHP afastado de uma parede montada, mostrando o perfil fino e as calhas laterais de altura total onde os painéis encaixam.",
      plainTitle: "O painel",
      plain: "Um painel interior fino que encaixa com precisão numa parede de vídeo maior.",
    },
    {
      title: "Módulo 2-em-1 e ligação sem fios",
      body: "À esquerda, o módulo 2-em-1 com a placa recetora integrada no próprio módulo. À direita, a ligação sem fios entre módulo e cabinete — sem cabo plano a atravessar a junta.",
      plainTitle: "Sem cabos soltos",
      plain: "A eletrónica vai dentro de cada módulo e liga sem cabos, por isso há menos coisas que possam falhar.",
    },
    {
      title: "Cabinete flexível, formas criativas",
      body: "As opções de meio-cabinete encaixam livremente com os cabinetes padrão. A Unilumin publica um intervalo de ângulo côncavo de 4°, 6° e 8° num cabinete e até 18° entre cabinetes, que é o que torna possíveis os cantos e as curvas à direita.",
      plainTitle: "Curvas e cantos",
      plain: "Os painéis podem inclinar-se para criar paredes curvas e cantos, e não apenas ecrãs planos.",
    },
    {
      title: "Proteção contra humidade e impacto",
      body: "Revestimento conformal contra humidade e camada de proteção das lâmpadas contra pancadas. A Unilumin lista ambos como opcionais e não como equipamento de série.",
      plainTitle: "Proteção extra",
      plain: "Revestimentos opcionais protegem o ecrã da humidade e de pancadas.",
    },
    {
      title: "Perfil do cabinete",
      body: "O cabinete LHP visto de frente, com a calha lateral e as aberturas dos conectores visíveis ao longo do lado direito.",
      plainTitle: "Visto de frente",
      plain: "O painel de frente, a mostrar como a aresta é fina.",
    },
    {
      title: "Vista explodida",
      body: "A face do módulo, a placa recetora e o cabinete em fundição, mostrados separadamente: a placa acompanha o módulo em vez de estar ligada ao cabinete, que é o design 2-em-1 mostrado acima.",
      plainTitle: "Por dentro",
      plain: "O painel desmontado nas suas poucas peças principais.",
    },
    {
      title: "Módulo retirado",
      body: "Um módulo afastado de um cabinete montado, deixando à vista a placa e o interior do cabinete por trás.",
      plainTitle: "Reparação fácil",
      plain: "Uma secção sai sozinha, sem desmontar a parede.",
    },
    {
      title: "Montagem em canto",
      body: "Dois cabinetes unidos num canto em ângulo reto, com a face a contornar a aresta.",
      plainTitle: "Num canto",
      plain: "Dois painéis juntam-se num canto e a imagem continua à volta.",
    },
    {
      title: "Montagem em curva",
      body: "Cabinetes dispostos numa curva côncava contínua.",
      plainTitle: "Uma parede curva",
      plain: "Painéis lado a lado numa curva suave.",
    },
  ],

  /* --- Comercial --------------------------------------------------------- */
  "bnx-ii": [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete BNXⅡ com o lado de manutenção ao lado. A traseira leva a espinha de energia e dados ao centro e as pegas de cada lado.",
      plainTitle: "O painel",
      plain: "A frente do painel e a traseira, onde ficam a alimentação e as pegas.",
    },
    {
      title: "Ligação sem fios",
      body: "Conector integrado entre cabinetes e cablagem oculta: a junta transporta energia e sinal sem chicote solto nas costas da parede.",
      plainTitle: "Ligações limpas",
      plain: "Os painéis ligam-se diretamente uns aos outros, sem cabos soltos atrás da parede.",
    },
    {
      title: "Manutenção frontal e traseira",
      body: "Os módulos saem pela frente com ferramenta de vácuo, e o cabinete admite também manutenção traseira onde exista acesso. Mostrado na orientação vertical e rodada.",
      plainTitle: "Manutenção fácil",
      plain: "As peças trocam-se pela frente ou por trás, conforme for mais prático no local.",
    },
    {
      title: "Formas que constrói",
      body: "Os formatos publicados para o cabinete: cilindros de canto redondo e quadrado, suspensão e encaixe misto, ângulos retos de 90° e traçados côncavos e convexos.",
      plainTitle: "Formas possíveis",
      plain: "Colunas, cantos, curvas e ecrãs suspensos, tudo com o mesmo painel.",
    },
    {
      title: "Formatos de cabinete",
      body: "O cabinete nos formatos horizontal, quadrado, panorâmico e vertical em que é apresentado. As imagens não estão à mesma escala, pelo que devem ser lidas como formas e não como tamanhos relativos.",
      plainTitle: "Tamanhos do painel",
      plain: "O painel existe em vários formatos, do quadrado ao largo e ao alto.",
    },
  ],
  "u-natural": [
    {
      title: "Acabamentos de superfície",
      body: "O U-Natural é um ecrã de textura decorativa — a face do painel é acabada em pedra ou madeira e lê-se como superfície arquitetónica quando está apagado.",
      plainTitle: "Parece pedra ou madeira",
      plain: "Desligado, o ecrã parece uma parede de pedra ou de madeira.",
    },
    {
      title: "Mapeamento contínuo",
      body: "O padrão de textura é personalizável e mapeia continuamente através das juntas, pelo que a parede se lê como uma superfície e não como um mosaico.",
      plainTitle: "Sem juntas à vista",
      plain: "O padrão continua de painel para painel e a parede parece uma só superfície.",
    },
    {
      title: "Construção do painel",
      body: "As camadas que a Unilumin publica para o painel: revestimento de proteção sobre película nano-ótica sobre a camada emissora COB/MIP EBL.",
      plainTitle: "Como é feito",
      plain: "As camadas de proteção por cima da superfície que emite a luz.",
    },
  ],

  /* --- Aluguer ----------------------------------------------------------- */
  lrs: [
    {
      title: "Cabinete, dois formatos",
      body: "O cabinete LRS nos formatos quadrado e alto, com a traseira à vista. Os fechos rápidos estão em todas as arestas e a caixa de controlo sai pelo centro.",
      plainTitle: "O painel",
      plain: "Um painel de aluguer em dois tamanhos, feito para montar e desmontar depressa.",
    },
    {
      title: "Vista explodida",
      body: "Módulos, estrutura fundida e caixa de controlo amovível mostrados separados. Cada um sai de forma independente, que é o que impede uma peça avariada de tirar o cabinete de serviço.",
      plainTitle: "Peças que se trocam",
      plain: "Cada peça sai sozinha, por isso uma avaria não para o espetáculo.",
    },
    {
      title: "Lado de manutenção e face",
      body: "O lado de manutenção ao lado da face acesa. Todos os fechos, pegas e conectores que uma equipa toca ficam do lado oposto ao público.",
      plainTitle: "Traseira e frente",
      plain: "Tudo o que a equipa manuseia fica atrás, longe da vista do público.",
    },
    {
      title: "Empilhado e suspenso",
      body: "O mesmo cabinete empilhado sobre estrutura de apoio e pendurado como parede suspensa.",
      plainTitle: "No chão ou suspenso",
      plain: "Pode ficar assente no chão ou suspenso de uma estrutura.",
    },
  ],
  "rn-ii": [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete RNⅡ com a face acesa atrás. Pegas curvas, espinha central de energia e sinal, e pontos de suspensão nos cantos.",
      plainTitle: "O painel",
      plain: "Um painel de aluguer com pegas e pontos de suspensão.",
    },
    {
      title: "Proteção de lâmpada U-shield",
      body: "O encapsulamento U-shield da Unilumin. Em P2.6 o fabricante classifica a lâmpada como três a quatro vezes mais resistente do que um SMD1515 comum — a afirmação é feita para esse pitch, não para toda a série.",
      plainTitle: "LED mais resistentes",
      plain: "Uma camada de proteção torna os pequenos LED muito mais difíceis de danificar.",
    },
    {
      title: "Vista explodida",
      body: "Módulos, estrutura e caixa de controlo separados. Os pontos de fecho verdes marcam o que a equipa liberta à mão, sem ferramenta.",
      plainTitle: "Sem ferramentas",
      plain: "Os pontos verdes soltam-se à mão.",
    },
    {
      title: "Construções criativas",
      body: "Ângulos retos, cubos fechados e encaixe misto a partir do mesmo cabinete, com o detalhe da dobradiça que permite 0°, ±60° e ±90° entre painéis.",
      plainTitle: "Formas criativas",
      plain: "Cantos, cubos e formas mistas com o mesmo painel.",
    },
  ],
  lrm: [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete LRM com a face acesa ao lado. A traseira é uma estrutura fundida aberta, com o campo de ventoinhas e a espinha central de controlo à vista.",
      plainTitle: "O painel",
      plain: "Um painel de aluguer visto por trás e pela frente.",
    },
    {
      title: "Peso por cabinete",
      body: "A LAMPRO publica 7,5 kg para o cabinete de 500 × 500 mm com 81 mm de profundidade, e 13,5 kg para o de 500 × 1000 mm. Numa parede em digressão, esse número define o número de camiões e o tamanho da equipa tanto como o pixel pitch.",
      plainTitle: "Leve de transportar",
      plain: "Painéis mais leves significam menos pessoas e menos camiões em cada evento.",
    },
    {
      title: "Encaixe múltiplo",
      body: "Traçados planos, construções em canto e secções curvas a partir do mesmo cabinete.",
      plainTitle: "Várias montagens",
      plain: "Paredes planas, em canto e curvas com o mesmo painel.",
    },
    {
      title: "Dissipação de calor",
      body: "Fluxo de ar pela estrutura traseira: o campo de ventoinhas atravessa as costas dos módulos e sai pela espinha central.",
      plainTitle: "Mantém-se fresco",
      plain: "Ventoinhas integradas afastam o calor do ecrã.",
    },
  ],
  "lrm-pro": [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete LRM Pro com a face acesa ao lado. Uma pega de tração no topo e os fechos rápidos ao longo dos dois lados.",
      plainTitle: "O painel",
      plain: "Um painel de aluguer com pega e fechos rápidos em todos os lados.",
    },
    {
      title: "Brilho e taxa de atualização",
      body: "A LAMPRO publica 700 nits em interior e 4 000–4 500 nits em exterior para esta série, a uma taxa de atualização de 7 860 Hz. Os dois valores de brilho são variantes distintas, não um intervalo coberto por um só painel.",
      plainTitle: "Interior e exterior",
      plain: "Versões de interior e de exterior, ambas com imagem estável quando filmada.",
    },
    {
      title: "Padrões de encaixe",
      body: "Encaixe esquerda-direita e encaixe em cruz mostrados na traseira — o cabinete fecha nas quatro arestas, pelo que um traçado não tem de ser retangular.",
      plainTitle: "Junta-se de qualquer forma",
      plain: "Os painéis fecham nos quatro lados, por isso a parede não tem de ser retangular.",
    },
    {
      title: "Vista explodida",
      body: "Módulo, caixa de controlo e estrutura separados, com a variante de face curva à esquerda a mostrar como o banco de módulos assenta numa estrutura dobrada.",
      plainTitle: "Por dentro",
      plain: "O painel desmontado, incluindo uma versão curva.",
    },
  ],

  /* --- DOOH -------------------------------------------------------------- */
  "lx-ii-pro": [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete de exterior LXⅡ Pro com o corpo traseiro selado ao lado.",
      plainTitle: "O painel",
      plain: "Um painel de exterior com a traseira selada.",
    },
    {
      title: "Dissipação e revestimentos",
      body: "A traseira fundida funciona como dissipador. A LAMPRO publica tratamento antioxidação, antiácido, anticorrosão e antissal sobre ela, que é o que de facto corrói um local costeiro ou à beira da estrada.",
      plainTitle: "Fresco e sem ferrugem",
      plain: "A traseira dissipa o calor e é tratada contra ferrugem, sal e poluição.",
    },
    {
      title: "Intempérie e fogo",
      body: "Estanque à água e ao pó contra areia e pólen levados pelo vento, e design resistente ao fogo. Ambos mostrados tal como o fabricante os ensaia e não como selo de classificação.",
      plainTitle: "Chuva, pó e fogo",
      plain: "Estanque à chuva e ao pó, e concebido para resistir ao fogo.",
    },
    {
      title: "Formatos de canto",
      body: "Construções em ângulo reto de 90° e canto redondo de 90°, com a disposição dos cabinetes atrás de cada uma. São estes os formatos com que se constroem os locais de 3D sem óculos.",
      plainTitle: "Ecrãs de canto",
      plain: "Montagens em canto e em curva, as que se usam nos painéis publicitários com efeito 3D.",
    },
  ],
  "ls-pro": [
    {
      title: "Cabinete, frente e verso",
      body: "O cabinete de exterior LS Pro com o lado de manutenção ao lado.",
      plainTitle: "O painel",
      plain: "Um painel de exterior visto pela frente e por trás.",
    },
    {
      title: "Superfície",
      body: "A face acesa em potência máxima. Uma parede de media de exterior especifica-se pela forma como aguenta a luz do dia atrás dela, não pelo aspeto num pavilhão escuro.",
      plainTitle: "Nítido de dia",
      plain: "Pensado para se ler bem com a luz do dia por trás.",
    },
    {
      title: "Resultados dos ensaios estruturais",
      body: "A LAMPRO publica o cabinete face a um requisito de vento de 150 km/h com resultado igual ou superior a 200 km/h, uma margem de 33%; e face a um requisito de compressão de 20 kN/m² com resultado de 33 kN/m², uma margem de 65%.",
      plainTitle: "Resistente ao vento",
      plain: "Ensaiado para aguentar ventos de 200 km/h ou mais.",
    },
    {
      title: "Módulo IP67",
      body: "O próprio módulo é selado a IP67 — a classificação está no módulo, pelo que uma falha do cabinete não põe água diretamente sobre as lâmpadas.",
      plainTitle: "Estanque por dentro",
      plain: "Cada módulo é estanque por si só, e não apenas a caixa exterior.",
    },
    {
      title: "Caixa de controlo horizontal",
      body: "A caixa de controlo monta na horizontal e pode ser operada pela frente ou pela traseira, o que decide se um totem em poste chega sequer a precisar de acesso traseiro.",
      plainTitle: "Acesso fácil",
      plain: "A caixa de controlo pode ser acedida pela frente ou por trás.",
    },
  ],
  lst: [
    {
      title: "Cabinete",
      body: "O cabinete de exterior LST. A estrutura tem marca de verificação Intertek.",
      plainTitle: "O painel",
      plain: "Um painel de exterior com marca de verificação Intertek.",
    },
    {
      title: "Construção da lâmpada e do módulo",
      body: "Lâmpadas de fio de ouro, que o fabricante classifica com mais 40% de estabilidade do que fio de cobre; módulo em alumínio fundido para prevenção de incêndio; e o conjunto módulo-cabinete em que assenta a afirmação de resistência.",
      plainTitle: "Feito para durar",
      plain: "LED de melhor qualidade e corpo metálico, para mais fiabilidade e segurança contra incêndio.",
    },
    {
      title: "Proteção contra a entrada de água e pó",
      body: "IP66 à frente e IP65 atrás, mostrado sob o ensaio de água do próprio fabricante.",
      plainTitle: "À prova de intempérie",
      plain: "Estanque à chuva e ao pó, à frente e atrás.",
    },
    {
      title: "Desempenho publicado",
      body: "Brilho de 7 500–10 000 nits, atualização a 7 680 Hz, contraste até um máximo de 40 000:1 e escala de cinzentos de 14 bits, em P4.44, P6.67, P8 e P10.",
      plainTitle: "Muito brilhante",
      plain: "Muito brilho, imagem estável e contraste profundo.",
    },
    {
      title: "Instalado",
      body: "Instalações à beira da estrada, em cobertura e em fachada da mesma série.",
      plainTitle: "Em utilização",
      plain: "Instalações reais à beira da estrada e em edifícios.",
    },
  ],
  lsk: [
    {
      title: "Cabinete",
      body: "O cabinete de exterior LSK, frente e verso.",
      plainTitle: "O painel",
      plain: "Um painel de exterior, frente e verso.",
    },
    {
      title: "Encaixe sem junta",
      body: "A série face a um ecrã convencional: a junta entre cabinetes é o critério por que se julga uma parede grande de exterior, por ser o único artefacto que não desaparece com a distância de visão.",
      plainTitle: "Juntas menos visíveis",
      plain: "As juntas entre painéis notam-se muito menos do que num ecrã convencional.",
    },
    {
      title: "Ângulo de visão",
      body: "180° na horizontal e 160° na vertical. O fabricante publica estes valores especificamente para o LSK2.8.",
      plainTitle: "Ângulo de visão amplo",
      plain: "A imagem vê-se bem de quase qualquer ângulo.",
    },
    {
      title: "Intempérie",
      body: "Uma instalação em estádio sob chuva — a condição para que um ecrã desportivo de exterior é de facto especificado.",
      plainTitle: "Funciona à chuva",
      plain: "Um ecrã de estádio a funcionar à chuva.",
    },
    {
      title: "Arrefecimento por convecção",
      body: "Fluxo de ar pelo interior do cabinete. Não há ventoinha no percurso, pelo que não há ventoinha que avarie nem nada a puxar pó para dentro do corpo.",
      plainTitle: "Sem ventoinhas",
      plain: "Arrefece com a circulação natural do ar: não há ventoinhas para avariar nem para puxar pó.",
    },
    {
      title: "Instalado",
      body: "Instalações à beira da estrada e em fachada da mesma série.",
      plainTitle: "Em utilização",
      plain: "Instalações reais à beira da estrada e em edifícios.",
    },
  ],
};

export const frameCopyByLocale = { en, pt };

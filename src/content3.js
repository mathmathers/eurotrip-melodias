/* ===== Pratos típicos, onde comer até €10 e apps ===== */
const DISHES = {
  lisboa: [
    ['Pastel de nata','Massa folhada crocante com creme de ovos e canela. Coma morno, com café, e prove em mais de um lugar.','Bom em qualquer pastelaria'],
    ['Bacalhau à Brás','Bacalhau desfiado com batata palha, ovos e cebola. Um dos pratos mais populares do país.','Aparece em quase todo prato do dia'],
    ['Bifana ou prego','Sanduíche de porco marinado (bifana) ou de bife (prego) no pão. Comida de balcão, barata e saborosa.','Peça com uma imperial (chope)'],
    ['Caldo verde','Sopa de batata com couve em tiras e rodelas de chouriço. Boa entrada nos fins de tarde frescos.',''],
    ['Arroz de pato ou de polvo','Arroz cremoso ao forno. Vale como prato do almoço para dividir.',''],
    ['Ginjinha','Licor de ginja (cereja azeda), servido em copinho. Tradição no Rossio e perto da Praça do Comércio.','Com ou sem fruta no copo']
  ],
  roma: [
    ['Carbonara','Gema de ovo, pecorino, guanciale (bochecha de porco) e pimenta. Sem creme: se oferecerem com creme, não é a receita autêntica.','Post: “reino das massas simples”'],
    ['Cacio e pepe','Só macarrão, pecorino romano e pimenta-do-reino. Simples, e a execução faz toda a diferença.','Post: “reino das massas simples”'],
    ['Amatriciana','Molho de tomate com guanciale e pecorino, em geral com bucatini ou rigatoni.','Post: “reino das massas simples”'],
    ['Carciofi alla romana ou alla giudia','Alcachofra, na estação em maio. A romana é cozida com hortelã e alho; a giudia é frita inteira, no bairro judeu.','Peça de entrada'],
    ['Supplì','Bolinho frito de arroz com ragu e mussarela, que “faz fio”. Lanche clássico romano.','Barato e rápido'],
    ['Pizza al taglio','Pizza romana retangular, vendida em pedaço e por peso. Pizza romana fina e crocante também vale.',''],
    ['Maritozzo','Pão doce macio recheado com chantilly, para o café da manhã.','Com cappuccino']
  ],
  florenca: [
    ['Bistecca alla fiorentina','Corte alto de bife com osso, mal passada e sem molho. Em Florença a carne é a estrela. É vendida por peso (peça para 2 ou mais pessoas), então não cabe no orçamento de €10.','Post: “Florença é carne, não massa”'],
    ['Lampredotto','Sanduíche de bucho bovino cozido, com molho verde. Comida de rua tradicional florentina, em carrinhos.','Barato (€4–6)'],
    ['Ribollita e pappa al pomodoro','Sopas toscanas de pão com legumes ou tomate. Bom almoço leve e barato em trattoria.',''],
    ['Schiacciata','Focaccia toscana recheada. A versão de sanduíche é um almoço rápido.',''],
    ['Crostini di fegatini','Torradas com patê de fígado de galinha, entrada clássica da Toscana.',''],
    ['Pici e panforte (Siena)','No dia em Siena: pici (massa grossa feita à mão) e panforte, doce de frutas secas e especiarias.','Para o dia de carro']
  ],
  veneza: [
    ['Cicchetti','Petiscos em pequenos pedaços de pão, servidos nos bacari com uma “ombra” (taça de vinho). Faça um circuito de bares.','€1–3 cada'],
    ['Sarde in saor','Sardinhas fritas marinadas com cebola, passas e pinoli. Prato antigo dos marinheiros venezianos.',''],
    ['Baccalà mantecato','Creme de bacalhau batido, em cima de polenta ou torrada. Muito presente nos cicchetti.',''],
    ['Bigoli in salsa','Massa grossa com molho de cebola e anchova. Simples e bem veneziana.',''],
    ['Risi e bisi','Arroz cremoso com ervilhas frescas, prato de primavera. Em maio é boa época.','De estação'],
    ['Spritz','Aperitivo nascido no Vêneto, com prosecco, Aperol ou Select e água com gás.','Ao fim da tarde']
  ],
  milao: [
    ['Risotto alla Milanese','Arroz com açafrão, manteiga e parmesão. Em Milão, esqueça as massas: o prato é este.','Post: “Milão come diferente”'],
    ['Ossobuco','Jarrete de vitela cozido devagar, tradicionalmente servido com o risotto de açafrão.','Post: “Milão come diferente”'],
    ['Cotoletta alla milanese','Bife de vitela empanado e frito na manteiga, com osso. Parente do “schnitzel”.',''],
    ['Panzerotto','Pastel frito recheado de mussarela e tomate. O clássico fica no Luini, perto do Duomo.','Barato'],
    ['Aperitivo nos Navigli','Drinque e petiscos no fim da tarde. Em vários bares o petisco está incluído no preço da bebida.',''],
    ['Risotto com pesce persico (Lago de Como)','Prato do lago: risotto com filé de perca, em geral com manteiga e sálvia.','Para o dia no lago']
  ],
  paris: [
    ['Croque-monsieur','Sanduíche quente de presunto e queijo gratinado, com molho béchamel. O croque-madame leva um ovo por cima.',''],
    ['Jambon-beurre','O sanduíche de baguete com presunto e manteiga, de padaria. Simples e muito parisiense.','Almoço barato'],
    ['Soupe à l’oignon','Sopa de cebola gratinada com queijo e pão. Boa em dia de frio ou chuva.',''],
    ['Steak-frites','Bife com batata frita, o prato de bistrô por excelência.',''],
    ['Crêpes e galettes','Crepe doce, e galette (massa de trigo-sarraceno) salgada com presunto, queijo e ovo.','Bom em barraca de rua'],
    ['Pain au chocolat e croissant','Café da manhã de padaria. Procure as que têm fila de moradores.','Menos de €2']
  ]
};
/* [nome, região, o que pedir, preço aproximado, observação]. Preços de guias de 2025–26: confirme antes de ir. */
const CHEAP = {
  lisboa: [
    ['Cantina das Freiras','Chiado','Prato do dia (menu completo)','~€10','Menu com sopa, prato, sobremesa, café e bebida (guia Taste of Lisboa)'],
    ['Maçã Verde','Perto da estação Santa Apolónia','Bacalhau à Brás, alheira com ovo, iscas','Pratos em geral abaixo de €10',''],
    ['Das Flores','Chiado, Rua das Flores','Bacalhau à Brás, croquetes','Preço não informado','Só almoço, fecha aos domingos'],
    ['Mondego','Atrás do Rossio','Polvo e pratos do dia','Preços “razoáveis”','Cidade baixa, boa para almoço'],
    ['Lucimar','Rua Francisco Tomás da Costa','Francesinha (também em meia dose)','Um pouco abaixo de €10','Prato grande, pode dividir'],
    ['Pastelaria Saga','Graça','Pastel de nata, francesinha e pratos do dia','Preço não informado','Parada boa junto ao miradouro da Graça']
  ],
  roma: [
    ['Pizzarium (Bonci)','Via della Meloria, perto dos Museus do Vaticano','Pizza al taglio gourmet, por peso','~€4 o pedaço','Perto dos Museus do Vaticano'],
    ['Pizzeria La Montecarlo','Perto da Piazza Navona','Pedaço de pizza al taglio','~€3',''],
    ['Supplizio','Perto do Campo de’ Fiori','Supplì','A partir de ~€3','Almoço rápido'],
    ['Trapizzino','Pantheon e Testaccio','Trapizzino (bolso de pizza recheado)','~€4','Prove o de frango à cacciatora'],
    ['Da Felice','Testaccio','Cacio e pepe','~€9 segundo um guia; pode ser mais','Reserve, e confira o preço atual'],
    ['Porchetta e mercados','Campo de’ Fiori e Mercato Testaccio','Sanduíche de porchetta','€3–5','Almoço de pé, barato'],
    ['Gelateria dei Gracchi, Fatamorgana','Várias unidades','Gelato pequeno','~€2,50 a €3','Sobremesa que cabe no orçamento']
  ],
  florenca: [
    ['Nerbone','Mercato Centrale (térreo), seg–sáb 7h–14h','Lampredotto no pão (~€5) ou boiled beef (~€6)','€5–6','Fecha às 14h'],
    ['Trippaio do Porcellino, Piazza dei Cimatori, San Frediano ou Sergio Pollini','Centro e Oltrarno, perto de Sant’Ambrogio','Lampredotto no pão','€4–6','Peça com molho verde'],
    ['All’Antico Vinaio','Via dei Neri','Schiacciata grande recheada','€8–10','Fila grande. Há alimentari com versões de €6–8 e sem fila'],
    ['Pizza al taglio','Centro, perto da Piazza San Marco','Pedaço por peso','€2–5','Boa para lanche'],
    ['Mercato Centrale (andar superior)','San Lorenzo, diariamente 10h–meia-noite','Pizza em pedaço (€4–6) ou massa fresca (€10–14)','€4–14','Dá para cada um escolher de um balcão diferente'],
    ['Café em pé no balcão','Qualquer bar','Espresso','~€1','Sentado custa mais']
  ],
  veneza: [
    ['Bacari (Cantina Do Mori, entre outros)','Perto do Rialto','Cicchetti com uma ombra de vinho','€1–3 cada','3 cicchetti e uma bebida cabem em €10–15'],
    ['Dal Moro’s Fresh Pasta To Go','San Polo','Caixinha de massa fresca para levar','A partir de €7','Coma na beira de um canal'],
    ['Acqua e Mais','Perto do Rialto','Cone de frituras de peixe (scartosso de pesse frito)','Preço não informado','Almoço de pé'],
    ['Pizza al Volo','Campo Santa Margherita','Pizza','Preço não informado','Perto de bares universitários, preço mais baixo'],
    ['Rosticceria Gislon','Perto do Rialto','Pratos prontos: massa, risoto, legumes','Preço não informado','Comida pronta para levar'],
    ['Pasticceria Tonolo','Dorsoduro','Doces típicos (fritole, bussolai)','~€2 um saquinho','Lanche doce'],
    ['Dica geral','Veneza','Coma longe da Praça San Marco','',  'Evite mesas de frente para os pontos turísticos: o preço é de turista']
  ],
  milao: [
    ['Luini','Perto do Duomo','Panzerotto de mussarela e tomate','~€2,50 a €4','Fila entre 12h30 e 14h'],
    ['Trapizzino','Várias unidades','Sanduíche de bolso, estilo romano','~€4',''],
    ['C’era una volta una piada','Várias unidades','Piadina grande','~€5','Vá um pouco antes ou depois das 13h'],
    ['Al Pizzetta','Cinque Giornate','Pizza em pedaço','~€2,50 (preço de um blog antigo)','Confira o preço atual'],
    ['Bomba','Garibaldi','Sanduíche de porco assado lento','~€7',''],
    ['Giannasi','Porta Romana','Meio frango assado','~€2,25 (blog antigo)','Comida de rua desde 1967'],
    ['Lago de Como (Varenna)','Dia no lago','Piquenique: focaccia, queijo e fruta de mercado','',  'As mesas à beira do lago custam mais caro']
  ],
  paris: [
    ['La Petite Hostellerie','35 Rue de la Harpe, Quartier Latin','Menu de mexilhões com batata frita e bebida','~€10','Guia World in Paris'],
    ['L’As du Fallafel','34 Rue des Rosiers, Marais (fecha aos sábados)','Falafel no pão sírio','~€8–10, confira','Fila grande; King Fallafel e Chez Hanna ficam na mesma rua'],
    ['Padarias (boulangeries)','Em qualquer bairro','Jambon-beurre, quiche, croissant','€4–7','Almoço de menu “formule” (sanduíche, bebida e doce) costuma custar ~€8–10'],
    ['Barracas de crepe','Perto de Montmartre e Quartier Latin','Galette salgada ou crepe de açúcar','€4–7','Evite as de frente para os monumentos'],
    ['Mercados de rua','Marché des Enfants Rouges (Marais)','Pratos prontos e frutas','Variável','Boa para o almoço de sábado']
  ]
};
/* when = dias antes do embarque em que vale baixar/criar conta */
const APPS = [
  {n:'Trenitalia',use:'Passagens de trem na Itália e plataforma (binario) em tempo real. Confira no app ou no site se o check-in digital é exigido na sua passagem.',where:'Itália',when:90,tag:'Essencial'},
  {n:'Italo',use:'Trens de alta velocidade que concorrem com a Trenitalia entre Roma, Florença, Veneza e Milão. Compare preços.',where:'Itália',when:90,tag:'Essencial',more:true},
  {n:'SNCF Connect',use:'Trens na França e na Eurostar/TGV. Útil se houver trecho de trem para Paris.',where:'França',when:90,tag:'Se houver trem',more:true},
  {n:'CP – Comboios de Portugal',use:'Trens em Portugal, como a linha de Sintra e Cascais.',where:'Portugal',when:30,tag:'Opcional',more:true},
  {n:'TheFork',use:'Reserva de restaurantes, com descontos em muitos. O post indica como segredo para comer bem pagando menos. Funciona na Itália, França e Portugal.',where:'Os três países',when:30,tag:'Essencial'},
  {n:'IT Taxi',use:'Chama táxis licenciados na Itália, com preço justo e pagamento no app. O post diz que o Uber é limitado e caro por lá.',where:'Itália',when:14,tag:'Essencial'},
  {n:'Bolt, Uber e FreeNow',use:'Corridas por app em Lisboa e em Paris.',where:'Portugal e França',when:14,tag:'Opcional',more:true},
  {n:'DeepL',use:'Tradutor mais fiel para mensagens formais, contratos de hospedagem e cardápios difíceis. Tem opção por câmera.',where:'Todos',when:14,tag:'Recomendado'},
  {n:'Waidy WOW',use:'Mapa de fontes de água potável (os “nasoni” de Roma). Economiza com garrafas plásticas e dá água gelada de graça.',where:'Roma, principalmente',when:14,tag:'Recomendado'},
  {n:'Google Maps (mapas offline)',use:'Baixe o mapa de cada cidade com Wi-Fi, para usar sem internet e sem gastar dados.',where:'Todos',when:3,tag:'Essencial',more:true},
  {n:'Citymapper',use:'Rotas de transporte público em Roma, Milão, Paris e Lisboa, com horários em tempo real.',where:'Roma, Milão, Paris e Lisboa',when:7,tag:'Recomendado',more:true},
  {n:'ViaMichelin',use:'Rotas de carro com custo de pedágio e combustível para o seu modelo. Útil para os dias de carro (Siena e Lago de Como).',where:'Dias de carro',when:30,tag:'Se alugar carro'},
  {n:'EasyPark',use:'Paga estacionamento pelo celular e evita multas. Só vale se alugar carro. Atenção às zonas ZTL, onde carro sem autorização leva multa.',where:'Dias de carro',when:30,tag:'Se alugar carro'},
  {n:'Satispay',use:'É o “Pix” italiano, mas exige codice fiscale e conta com IBAN europeu. Para turistas, em geral não vale o trabalho: leve cartão e algum dinheiro para cafés e feiras.',where:'Itália',when:0,tag:'Pular',skip:true},
  {n:'Municipium e IO App',use:'Servem a quem mora na Itália: avisos da prefeitura (Municipium) e serviços do governo (IO). Sem uso para turistas.',where:'Itália',when:0,tag:'Pular',skip:true}
];

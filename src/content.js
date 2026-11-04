const CITIES = {
  lisboa:  {name:'Lisboa',  country:'Portugal', lat:38.7223, lon:-9.1393, tz:1, spot:'Cais das Colunas (Praça do Comércio), Miradouro de Santa Luzia ou Senhora do Monte.', clim:'Brisa do Tejo e noites mais frescas: leve casaco à noite. Ladeiras de Alfama pedem tênis confortável.'},
  roma:    {name:'Roma',    country:'Itália',   lat:41.9028, lon:12.4964, tz:2, spot:'Colina do Janículo (Gianicolo), terraço do Pincio ou Jardim das Laranjeiras no Aventino.', clim:'Dias quentes entre os monumentos de pedra: água, chapéu e roupa leve. Igrejas exigem ombros e joelhos cobertos.'},
  florenca:{name:'Florença',country:'Itália',   lat:43.7696, lon:11.2558, tz:2, spot:'Piazzale Michelangelo ou a escadaria de San Miniato al Monte; Ponte Vecchio na hora dourada.', clim:'Dias agradáveis e noites frescas; boa época para o passeio de carro pela Toscana.'},
  veneza:  {name:'Veneza',  country:'Itália',   lat:45.4408, lon:12.3155, tz:2, spot:'Zattere e Punta della Dogana no fim do dia; Riva degli Schiavoni para o nascer do sol.', clim:'Umidade alta perto da laguna e chuva ocasional: leve uma capa fina. Calçado antiderrapante ajuda nas pontes molhadas.'},
  milao:   {name:'Milão',   country:'Itália',   lat:45.4642, lon:9.1900,  tz:2, spot:'Terraços do Duomo ou os canais dos Navigli no aperitivo.', clim:'É a cidade com mais chuva em volume (pancadas passageiras). Leve capa fina; à beira do lago de Como costuma ser mais fresco.'},
  paris:   {name:'Paris',   country:'França',   lat:48.8566, lon:2.3522,  tz:2, spot:'Trocadéro, Pont Alexandre III ou escadaria do Sacré-Cœur; a Torre Eiffel brilha por alguns minutos a cada hora depois de escurecer.', clim:'A mais fresca e a mais chuvosa em número de dias: leve casaco e guarda-chuva dobrável. Anoitece perto das 21h30.'}
};
const EXTRA_SUN = [
  {key:'siena', name:'Siena (Toscana)', lat:43.3188, lon:11.3308, tz:2, from:'florenca', offset:3, note:'Dia de carro',tip:'Piazza del Campo no fim da tarde, antes de voltar a Florença.'},
  {key:'como',  name:'Lago de Como (Varenna)', lat:46.0103, lon:9.2850, tz:2, from:'milao', offset:2, note:'Dia no lago',tip:'Orla de Varenna ou o barco de volta no fim da tarde.'}
];
const CLIMATE = {
  lisboa:{tmax:22.8,tmin:14.1,rain:50.7,days:5.7}, roma:{tmax:23.3,tmin:12.8,rain:58.4,days:7},
  florenca:{tmax:24.4,tmin:11.7,rain:63.5,days:null}, veneza:{tmax:22.2,tmin:13.3,rain:81.3,days:null},
  milao:{tmax:24.2,tmin:13.1,rain:95,days:8}, paris:{tmax:20.2,tmin:11.1,rain:69.0,days:9.2}
};
const CLIM_SRC = 'Maio, normais 1991–2020: Lisboa (IPMA, Gago Coutinho); Roma (estação de Ciampino); Florença (Peretola) e Veneza (Tessera), normais WMO; Milão (Climates to Travel); Paris (Parc Montsouris, Météo-France). As estações ficam alguns km do centro, então o centro pode ser um pouco mais quente. Dias de chuva = dias com 1 mm ou mais; não informado para Florença e Veneza.';
const COUNTRIES = [
  {name:'Portugal', cities:['lisboa']}, {name:'Itália', cities:['roma','florenca','veneza','milao']}, {name:'França', cities:['paris']}
];
const P='plan', S='sug';
const DAYS = {
 lisboa:[
  {t:'Voo para Lisboa', it:[['21:00','Voo Brasil → Lisboa (saída à noite, chegada no dia seguinte)',P],['','A planilha de itinerário diz VCP–LIS e a de despesas diz GRU–LIS: confirmar o aeroporto',S]]},
  {t:'Chegada e centro histórico', it:[['11:00','Chegada em Lisboa (LIS)',P],['13:00','Check-in no Airbnb',P],['13:30','Almoço no centro de Lisboa',P],['15:00','Caminhada pela Praça do Comércio até a Rua Augusta',P],['16:30','Chiado: café A Brasileira e a estátua de Fernando Pessoa',P],['21:00','Jantar com fado',P]]},
  {t:'Alfama e Belém', it:[['Manhã','Alfama: Sé, Miradouro de Santa Luzia e Castelo de São Jorge',S],['Tarde','Belém: Mosteiro dos Jerónimos, Torre de Belém e pastéis de Belém',S],['Fim de tarde','Pôr do sol no Cais das Colunas; livraria Bertrand, no Chiado, tida como a mais antiga do mundo em funcionamento',S]]},
  {t:'Rumo à Itália', it:[['Manhã','Café da manhã sem pressa e últimas compras',S],['Dia','Voo Lisboa → Roma (ainda não consta nas despesas)',S]]}
 ],
 roma:[
  {t:'Chegada em Roma', it:[['Tarde','Check-in, Piazza Navona e Panteão',S],['Noite','Fontana di Trevi iluminada',P]]},
  {t:'Vaticano', it:[['Manhã','Museus Vaticanos e Capela Sistina, ingresso sem fila (sem guia)',P],['Tarde','Basílica de São Pedro e a ponte de Castel Sant’Angelo',S],['Nota','Às quartas há audiência geral do Papa na Praça São Pedro; por isso o Vaticano ficou na terça',S]]},
  {t:'Roma antiga', it:[['Manhã','Coliseu + Monte Palatino + Fórum Romano, sem tour',P],['Tarde','Bairro Monti e a colina do Capitólio',S],['Fim de tarde','Pôr do sol no Janículo',S]]},
  {t:'Arte e catacumbas', it:[['Manhã','Galleria Borghese, com horário marcado (sem guia), e Villa Borghese',P],['Tarde','Catacumbas de São Calixto, na Via Ápia',P],['Fim de tarde','Escadaria da Praça de Espanha e a livraria laFeltrinelli',P]]},
  {t:'Rumo a Florença', it:[['Manhã','Último cappuccino e gelato',S],['Dia','Trem Roma → Florença (cerca de 1h30)',P]]}
 ],
 florenca:[
  {t:'Chegada em Florença', it:[['Tarde','Ponte Vecchio e Piazza della Signoria',S],['Fim de tarde','Pôr do sol no Piazzale Michelangelo',S]]},
  {t:'Duomo e Davi', it:[['Manhã','Tour guiado pelo Duomo: cúpula de Brunelleschi e Batistério',P],['Tarde','Galleria dell’Accademia com tour guiado (o Davi)',P],['Noite','Passeio pelo Oltrarno',S]]},
  {t:'Uffizi e Oltrarno', it:[['Manhã','Galeria Uffizi (reserva recomendada)',S],['Tarde','Jardim de Boboli e a Piazza Santo Spirito',S],['Extra','Livraria Todo Modo',S]]},
  {t:'Toscana de carro', it:[['Manhã','Retirada do carro alugado; Chianti e San Gimignano',P],['Tarde','Siena: Piazza del Campo, Catedral e Biblioteca Piccolomini',P],['Nota','Segundas-feiras Uffizi e Accademia fecham; por isso o dia de carro cai aqui',S]]},
  {t:'Rumo a Veneza', it:[['Manhã','Mercato Centrale e compras de couro',S],['Dia','Trem Florença → Veneza (cerca de 2h)',P]]}
 ],
 veneza:[
  {t:'Chegada em Veneza', it:[['Tarde','Vaporetto linha 1 pelo Grande Canal e Ponte di Rialto',S],['Fim de tarde','Pôr do sol nas Zattere',S]]},
  {t:'São Marcos e Dorsoduro', it:[['Manhã','Basílica de São Marcos e Palácio Ducal com a Ponte dos Suspiros (cedo, com reserva)',S],['Tarde','Dorsoduro e a livraria Acqua Alta',S]]},
  {t:'Ilhas da laguna', it:[['Dia','Murano (vidro), Burano (casas coloridas) e Torcello, de vaporetto',S]]},
  {t:'Rumo a Milão', it:[['Manhã','Cannaregio e o antigo Gueto',S],['Dia','Trem Veneza → Milão (cerca de 2h30; ainda não consta nas despesas)',S]]}
 ],
 milao:[
  {t:'Chegada em Milão', it:[['Fim de tarde','Navigli e aperitivo à beira do canal',S]]},
  {t:'Duomo e Última Ceia', it:[['Manhã','A Última Ceia de Leonardo (reservar com meses de antecedência)',S],['Tarde','Duomo e terraços, Galleria Vittorio Emanuele II e Quadrilátero da moda',S]]},
  {t:'Lago de Como', it:[['Dia','Passeio ao Lago de Como: trem até Varenna e barco até Bellagio',P]]},
  {t:'Rumo a Paris', it:[['Manhã','Castelo Sforzesco e Parco Sempione',S],['Dia','Voo Milão → Paris',P]]}
 ],
 paris:[
  {t:'Chegada em Paris', it:[['Tarde','Check-in; passeio pela Île Saint-Louis e o Marais',S]]},
  {t:'Torre Eiffel e Sena', it:[['Manhã','Torre Eiffel, Trocadéro e Champs-Élysées até o Arco do Triunfo',P],['Noite','Jantar no Rio Sena (2 pessoas)',P],['Nota','O Louvre fecha às terças, por isso ele fica para quarta',S]]},
  {t:'Louvre', it:[['Manhã','Museu do Louvre',P],['Tarde','Jardim das Tulherias; Musée d’Orsay como opção',S]]},
  {t:'Paris histórica', it:[['Manhã','Notre-Dame (por fora), Sainte-Chapelle e Quartier Latin',S],['Tarde','Livraria Shakespeare and Company',S],['Fim de tarde','Pôr do sol em Montmartre, Sacré-Cœur',S]]},
  {t:'Voo de volta', it:[['Manhã','Última caminhada e compras',S],['Dia','Voo Paris → São Paulo',P]]}
 ]
};
const FLIGHT_DAY = DAYS.lisboa.shift();
const LEGS = [
  {from:'Brasil',to:'Lisboa',how:'Voo',key:'GRU',ok:true},
  {from:'Lisboa',to:'Roma',how:'Voo',ok:false},
  {from:'Roma',to:'Florença',how:'Trem',key:'Roma - Flor',ok:true},
  {from:'Florença',to:'Veneza',how:'Trem',key:'Flor',ok:true},
  {from:'Veneza',to:'Milão',how:'Trem',ok:false},
  {from:'Milão',to:'Paris',how:'Voo',key:'Milão - Paris',ok:true},
  {from:'Paris',to:'Brasil',how:'Voo',key:'PAR',ok:true}
];
const PASSEIOS_EXTRA = [
 ['lisboa','Mosteiro dos Jerónimos e Torre de Belém','Obra-prima do estilo manuelino.',false],
 ['lisboa','Castelo de São Jorge','Vista de toda a cidade e das ruínas mouras.',false],
 ['lisboa','Elétrico 28','Percorre Alfama, Graça e Baixa; melhor cedo, para fugir da fila.',false],
 ['roma','Basílica de São Pedro e cúpula','A subida à cúpula é opcional e tem escadas.',false],
 ['roma','Castel Sant’Angelo','Mausoléu de Adriano que virou fortaleza papal.',true],
 ['roma','Trastevere e Janículo','Jantar no bairro e pôr do sol no alto.',false],
 ['florenca','Galeria Uffizi','Botticelli, Leonardo e Michelangelo.',true],
 ['florenca','Piazzale Michelangelo','Melhor vista da cidade, de graça.',false],
 ['florenca','Jardim de Boboli e Palazzo Pitti','Bom para a tarde de domingo.',false],
 ['florenca','San Gimignano e Chianti','Aproveitar o dia de carro pela Toscana.',false],
 ['veneza','Basílica de São Marcos','Mosaicos dourados; ingresso com horário evita fila.',true],
 ['veneza','Palácio Ducal e Ponte dos Suspiros','Sede do governo da República de Veneza.',true],
 ['veneza','Murano, Burano e Torcello','Vidro, renda e a igreja mais antiga da laguna.',false],
 ['veneza','Libreria Acqua Alta','Livraria famosa pelos livros guardados em banheiras e gôndola.',false],
 ['milao','Duomo de Milão e terraços','Subir pelas escadas ou de elevador.',true],
 ['milao','A Última Ceia','Visita de cerca de 15 minutos, com horário marcado; esgota cedo.',true],
 ['milao','Galleria Vittorio Emanuele II','Galeria coberta de 1877, com livrarias e cafés.',false],
 ['milao','Castelo Sforzesco','Pátios gratuitos e museus dentro.',false],
 ['paris','Sainte-Chapelle','Vitrais do século XIII.',true],
 ['paris','Notre-Dame','Reaberta em dezembro de 2024; visita por dentro, com reserva.',true],
 ['paris','Montmartre e Sacré-Cœur','Pôr do sol e ruas de artistas.',false],
 ['paris','Musée d’Orsay','Impressionistas numa antiga estação de trem.',true],
 ['paris','Shakespeare and Company','Livraria lendária da Rive Gauche.',false],
 ['paris','Palácio de Versalhes','Dia extra opcional; fecha às segundas.',true]
];
const STUDY = {
 lisboa:{sites:[
  ['Alfama, Baixa e o terremoto de 1755',['O terremoto, o maremoto e os incêndios destruíram a maior parte da cidade','O Marquês de Pombal reconstruiu a Baixa em quadrícula; Alfama sobreviveu e guarda o traçado mouro','Reconquista cristã em 1147']],
  ['Belém e a Era dos Descobrimentos',['Vasco da Gama chega à Índia em 1498','Estilo manuelino: cordas, esferas armilares e motivos do mar','Os pastéis de Belém são feitos desde 1837']],
  ['Fado',['Patrimônio Imaterial da UNESCO desde 2011','Amália Rodrigues, a voz mais famosa','Nas casas de fado, silêncio quando a guitarra portuguesa começa']],
  ['Chiado e Pessoa',['O incêndio de 1988 e a reconstrução do bairro','Fernando Pessoa e seus heterônimos, o café A Brasileira']]
 ], read:['Livro do Desassossego (Fernando Pessoa)','Viagem a Portugal (José Saramago)','Trechos de Os Lusíadas (Camões)'], film:['Lisbon Story (Wim Wenders, 1994)','Trem Noturno para Lisboa (2013)'],
 say:['Obrigado / Obrigada','Uma bica, por favor (café expresso)','A conta, se faz favor']},
 roma:{sites:[
  ['Coliseu, Palatino e Fórum',['Inaugurado no ano 80, dinastia Flávia','O Fórum era o centro político; o Palatino, a colina dos palácios imperiais','O hipogeu: túneis e elevadores sob a arena']],
  ['Vaticano e Capela Sistina',['Teto de Michelangelo, 1508–1512, e o Juízo Final, 1536–1541','As Estâncias de Rafael, com a Escola de Atenas','São Pedro: cúpula de Michelangelo e baldaquino de Bernini']],
  ['Galleria Borghese',['O cardeal Scipione Borghese, colecionador e mecenas','Esculturas de Bernini: Apolo e Dafne e O Rapto de Prosérpina','Caravaggio e Ticiano']],
  ['Catacumbas',['Eram cemitérios cristãos primitivos, não esconderijos','Via Ápia e a cripta dos papas','Símbolos cristãos nas paredes: peixe, âncora e pomba']],
  ['Trevi e Panteão',['Fontana di Trevi, concluída em 1762; a tradição das moedas','Panteão: construído sob o imperador Adriano, cúpula de concreto sem armação e o óculo no topo','Túmulo de Rafael dentro do Panteão']]
 ], read:['SPQR (Mary Beard)','Eu, Cláudio (Robert Graves)'], film:['A Grande Beleza (2013)','A Princesa e o Plebeu (1953)'],
 say:['Buongiorno / Buonasera','Il conto, per favore','Quanto costa?','Un tavolo per quattro']},
 florenca:{sites:[
  ['Duomo e a cúpula de Brunelleschi',['Obra iniciada em 1296; cúpula construída entre 1420 e 1436','Como se ergueu uma cúpula tão grande sem estrutura de madeira por baixo','A Porta do Paraíso, de Ghiberti, no Batistério']],
  ['Academia e o Davi',['Michelangelo esculpiu o Davi entre 1501 e 1504, de um bloco que outros haviam desistido de usar','Ficou na Piazza della Signoria até 1873; lá hoje há uma réplica','Os “Prisioneiros” inacabados no corredor']],
  ['Os Médici e o Renascimento',['Banqueiros que financiaram artistas; Lorenzo, o Magnífico','Uffizi: Botticelli, O Nascimento de Vênus e a Primavera','Vasari, o primeiro grande biógrafo de artistas']],
  ['Siena e a Biblioteca Piccolomini',['Afrescos de Pinturicchio (por volta de 1502–1507) sobre a vida do papa Pio II','As contradas e a Piazza del Campo, palco do Palio','O Palio acontece em julho e agosto, não em maio']]
 ], read:['A Agonia e o Êxtase (Irving Stone)','Inferno (Dante, nascido em Florença)','Vidas dos Artistas (Vasari), trechos'], film:['Uma Janela para o Amor (1985)'],
 say:['Scusi, dov’è…?','Un caffè, per favore','Posso pagare con la carta?']},
 veneza:{sites:[
  ['A República de Veneza',['Governada por doges por mais de mil anos, de 697 a 1797','Comércio com o Oriente e a figura de Marco Polo','O Arsenal: estaleiro que montava navios em série']],
  ['Basílica de São Marcos e Palácio Ducal',['As relíquias de São Marcos chegaram de Alexandria em 829','Mosaicos dourados e os cavalos de bronze (os de fora são réplicas)','O Campanário caiu em 1902 e foi reconstruído igual']],
  ['Murano, Burano e Torcello',['Os vidreiros foram para Murano em 1291, por risco de incêndio','Burano: renda e as casas coloridas','Torcello: onde a laguna começou a ser povoada']],
  ['Uma cidade sobre a água',['Construída sobre estacas de madeira cravadas na lama','Acqua alta e as barreiras MOSE, em operação desde 2020']]
 ], read:['Veneza (Peter Ackroyd, Venice: Pure City)','Morte em Veneza (Thomas Mann)'], film:['Summertime (1955)'],
 say:['Grazie mille','Un bicchiere d’acqua, per favore','Dov’è la fermata del vaporetto?']},
 milao:{sites:[
  ['Duomo de Milão',['Construção iniciada em 1386 e estendida por séculos','A Madonnina dourada no ponto mais alto','Os terraços permitem caminhar entre os pináculos']],
  ['A Última Ceia',['Leonardo pintou por volta de 1495–1498, no refeitório de Santa Maria delle Grazie','Técnica experimental na parede seca, por isso se deteriorou cedo','Sobreviveu ao bombardeio de 1943']],
  ['Galleria e La Scala',['A Galleria foi inaugurada em 1877; o teatro La Scala, em 1778','Tradição do aperitivo e da moda italiana']],
  ['Lago de Como',['Lago de origem glacial, o mais profundo da Itália, com cerca de 410 m','Villa del Balbianello e Villa Carlotta','Cenário do romance Os Noivos, de Manzoni']]
 ], read:['Leonardo da Vinci (Walter Isaacson)','Os Noivos (Alessandro Manzoni), primeiro capítulo'], film:['Eu Sou o Amor (2009)'],
 say:['Un aperitivo, per favore','Un biglietto per Varenna','Scusi, quale binario?']},
 paris:{sites:[
  ['Louvre',['Fortaleza medieval, depois palácio real, museu desde 1793','A pirâmide de I. M. Pei, de 1989','Estratégia: escolher 3 alas, já que ver tudo é impossível: Mona Lisa, Vênus de Milo e Vitória de Samotrácia']],
  ['Torre Eiffel',['Construída para a Exposição Universal de 1889','Foi criticada por artistas e intelectuais da época','Tem cerca de 330 m com a antena']],
  ['Île de la Cité e Sainte-Chapelle',['Berço de Paris: os Parisii e a cidade romana de Lutécia','Sainte-Chapelle, de Luís IX, com vitrais do século XIII','O incêndio de Notre-Dame em 2019 e a reabertura em 2024']],
  ['Paris de Haussmann e Montmartre',['As grandes avenidas das décadas de 1850 a 1870','Sacré-Cœur, construída entre 1875 e 1914','Shakespeare and Company e a Paris dos escritores']]
 ], read:['Paris é uma festa (Hemingway)','O Corcunda de Notre-Dame (Victor Hugo)'], film:['Meia-Noite em Paris (2011)','O Fabuloso Destino de Amélie Poulain (2001)'],
 say:['Bonjour / Bonsoir','Merci beaucoup','L’addition, s’il vous plaît','Parlez-vous anglais ?']}
};
const STUDY_PLAN = [
 ['Nov–dez 2026','Roma antiga e italiano básico: Coliseu, Fórum, Vaticano'],
 ['Jan 2027','Renascimento em Florença: Michelangelo, os Médici, Brunelleschi'],
 ['Fev 2027','Veneza e Milão: a República, a Última Ceia e Como'],
 ['Mar 2027','Paris: Louvre, Haussmann e frases em francês'],
 ['Abr 2027','Lisboa e Descobrimentos; reservar ingressos com horário'],
 ['Início de maio','Revisão rápida e baixar mapas offline']
];

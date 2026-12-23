/* ===== jantares ===== */
const DINNERS = {
 lisboa:{1:'Cervejaria Ramiro (frutos do mar, chegar cedo), Taberna da Rua das Flores ou Time Out Market'},
 roma:{0:'Ai Tre Scalini, em Monti (vinhos e petiscos), ou La Taverna dei Fori Imperiali, perto do Coliseu',2:'Hostaria Dino e Tony, no bairro Prati, perto do Vaticano (massas romanas)',3:'Roscioli Salumeria con Cucina (reservar), a pizzaria Da Baffetto ou Da Enzo al 29, em Trastevere'},
 florenca:{0:'Trattoria Za-Za ou Il Latini (bistecca alla fiorentina; reservar)',1:'Trattoria Cammillo ou Osteria Santo Spirito, no Oltrarno',2:'Trattoria Sostanza (clássico florentino; reservar)',3:'Jantar leve no Mercato Centrale, com várias opções no mesmo salão'},
 veneza:{0:'Cantina Do Mori (cicchetti perto de Rialto) ou Osteria alle Testiere (reservar)',1:'Osteria Al Squero (cicchetti ao lado do estaleiro de gôndolas) ou Ai Promessi Sposi, em Cannaregio',2:'Al Timon (aperitivo à beira do canal) ou Antiche Carampane (frutos do mar; reservar)'},
 milao:{0:'El Brellin, junto ao canal dos Navigli',1:'Trattoria Milanese (ossobuco e risoto alla milanese) ou Savini, na Galleria (clássico e mais caro)',2:'Ratanà (cozinha lombarda moderna) ou uma fatia na Pizzeria Spontini'},
 paris:{0:'Marais: Breizh Café (crepes), L’As du Fallafel ou Chez Janou (cozinha provençal)',2:'Le Grand Colbert (brasserie clássica) ou Bouillon Chartier (tradicional e em conta; tem fila)',3:'Montmartre: Le Consulat ou Bouillon Pigalle'}
};
for (const [k,m] of Object.entries(DINNERS)) for (const [i,t] of Object.entries(m)) {
  const day = DAYS[k][+i]; const n = day.it.findIndex(x=>x[0]==='Nota');
  const item = ['Jantar','Sugestão: '+t,S];
  if (n>=0) day.it.splice(n,0,item); else day.it.push(item);
}
/* ===== pendências ===== */
const PEND = [
 {g:'Documentos e obrigações', id:'passaporte', t:'Passaportes válidos para os 4 viajantes', w:'Confira a validade e as folhas livres. A regra geral do espaço Schengen pede validade de pelo menos 3 meses depois da data de saída; confirme a regra vigente.', when:'Agora'},
 {g:'Documentos e obrigações', id:'etias', t:'ETIAS (autorização de viagem da UE)', w:'Taxa prevista de € 20 por pessoa. Nas fontes consultadas ainda não havia data de início confirmada; acompanhe e só use o site oficial da UE.', when:'Acompanhar até a viagem'},
 {g:'Documentos e obrigações', id:'seguro', t:'Seguro viagem', w:'Cobertura médica de pelo menos € 30.000 por pessoa é a referência do espaço Schengen. Guarde a apólice no celular e impressa.', match:/seguro/, when:'Contratar até 60 dias antes (março)'},
 {g:'Documentos e obrigações', id:'pid', t:'Carteira de Motorista Internacional (PID)', w:'Para quem vai dirigir em Florença. Na Itália leve a CNH original junto com a PID; muitas locadoras não aceitam só a PID nem a CNH digital. Emitida no Detran.', when:'Emitir até março'},
 {g:'Documentos e obrigações', id:'carro', t:'Aluguel de carro em Florença', w:'Reserve com o cartão de crédito do motorista (caução). Cuidado com as ZTL, zonas de tráfego restrito dos centros históricos: multa automática. Confirme câmbio manual ou automático.', match:/aluguel de carro flor/, when:'Reservar até março'},
 {g:'Reservas e contratações', id:'lis-rom', t:'Voo Lisboa → Roma', w:'Ainda não consta nas Despesas. Sem ele a viagem não fecha entre Portugal e Itália.', when:'Quanto antes'},
 {g:'Reservas e contratações', id:'catac', t:'Catacumbas de São Calixto fecham às quartas', w:'O dia 12/05/2027 é quarta-feira. Trocar o dia ou visitar as Catacumbas de São Sebastião (Via Ápia, abertas de segunda a sábado).', when:'Antes de comprar o ingresso'},
 {g:'Reservas e contratações', id:'malas', t:'Malas nos dias de chegada cedo', w:'Florença (trem chega 08:31, check-in 15h), Milão (11:26, check-in 14h) e Paris (13:22, check-in 15h). Combinar com os anfitriões ou usar guarda-volumes.', when:'1 mês antes'},
 {g:'Reservas e contratações', id:'ing', t:'Ingressos com horário marcado', w:'Vaticano, Coliseu, Galleria Borghese, Accademia, Uffizi, Última Ceia, Torre Eiffel e Louvre. A Última Ceia e a Borghese esgotam com semanas de antecedência.', when:'Assim que abrirem as vendas'},
 {g:'Recomendados', id:'chip', t:'Chip ou eSIM internacional', w:'Um por casal basta se ficarem juntos. Instalar o eSIM antes de embarcar evita fila no aeroporto.', match:/chip/, when:'Até abril'},
 {g:'Recomendados', id:'cambio', t:'Euros em espécie e Cartão Viagem Pré', w:'A planilha prevê boa parte das despesas “em dinheiro”, e o Cartão Viagem Pré está sem valor. Avise os bancos da viagem e leve um cartão reserva.', when:'1 mês antes'},
 {g:'Recomendados', id:'offline', t:'Mapas offline, cópias dos documentos e contatos de emergência', w:'Baixe os mapas de cada cidade, fotografe passaportes e apólice, anote o telefone do seguro.', when:'Semana anterior'},
 {g:'Recomendados', id:'adapt', t:'Adaptadores de tomada', w:'Os tipos C e F cobrem Portugal, Itália e França; leve um por pessoa e um carregador múltiplo.', when:'Antes de embarcar'}
];
/* ===== estudos: mais livros, filmes e vídeos ===== */
const MORE = {
 lisboa:{read:['O Ano da Morte de Ricardo Reis (José Saramago)','Os Maias (Eça de Queirós)','Lisboa, Livro de Bordo (José Cardoso Pires)','Trem Noturno para Lisboa (Pascal Mercier)'],film:['Capitães de Abril (2000)','Fados (Carlos Saura, 2007)','Amália (2008)','Tabu (2012)']},
 roma:{read:['Anjos e Demônios (Dan Brown)','Quo Vadis (Henryk Sienkiewicz)','Memórias de Adriano (Marguerite Yourcenar)','Roma (Steven Saylor)'],film:['A Doce Vida (Fellini, 1960)','Gladiador (2000)','Ben-Hur (1959)','Roma, série (HBO, 2005–2007)']},
 florenca:{read:['O Príncipe (Maquiavel)','Decamerão (Boccaccio)','Inferno (Dan Brown)','Uma Janela para o Amor, romance (E. M. Forster)'],film:['Chá com Mussolini (1999)','Médici: Mestres de Florença, série (2016)','Sob o Sol da Toscana (2003)','Inferno (2016)']},
 veneza:{read:['As Cidades Invisíveis (Italo Calvino)','O Livro das Maravilhas (Marco Polo)','O Mercador de Veneza (Shakespeare)','Memórias de Casanova'],film:['Morte em Veneza (Visconti, 1971)','O Turista (2010)','Casanova (2005)','Indiana Jones e a Última Cruzada (1989)']},
 milao:{read:['A Cartuxa de Parma (Stendhal)','O Código Da Vinci (Dan Brown)','A Casa Gucci (Sara Gay Forden)'],film:['Rocco e Seus Irmãos (Visconti, 1960)','Milagre em Milão (De Sica, 1951)','Casa Gucci (2021)','Star Wars: Ataque dos Clones (cenas na Villa del Balbianello, Como)','Cassino Royale (2006, também no lago de Como)']},
 paris:{read:['Na Pior em Paris e Londres (George Orwell)','Os Três Mosqueteiros (Alexandre Dumas)','O Fantasma da Ópera (Gaston Leroux)','Em Busca do Tempo Perdido (Proust), primeiro volume'],film:['Antes do Pôr do Sol (2004)','Um Americano em Paris (1951)','Os Miseráveis (2012)','Ratatouille (2007)','Hugo (2011)','Emily em Paris, série']}
};
for (const [k,m] of Object.entries(MORE)) { STUDY[k].read.push(...m.read); STUDY[k].film.push(...m.film); }
const YT = id => 'https://www.youtube.com/watch?v='+id;
const VIDEOS = {
 lisboa:[['O Terramoto de 1755: a maior tragédia da história de Portugal','CobJ0rrW9b8','PT'],['O dia que a terra tremeu: o terremoto de Lisboa, 1755','FGMzpKtG8L0','PT'],['Reviver o terramoto de 1755 (QUAKE)','nejdNNtYr7M','PT'],['O que fazer em Belém: Torre, Jerónimos e pastéis','YriNX1pFMlc','PT'],['História do Fado','PwPQ8HI2wvk','PT'],['Amália Rodrigues, a rainha do fado','92LFsu7IdUE','PT']],
 roma:[['Como é o tour guiado pelo Coliseu, Fórum Romano e Palatino','_oqQLBeftfw','PT'],['O Fórum Romano: um lugar de importantes decisões','1VOkwyxSKuY','PT'],['Teto da Capela Sistina: a obra-prima de Michelangelo','BpHyHgtES-4','PT'],['O teto da Capela Sistina, de Michelangelo','b8jWe3NExhU','PT'],['Fontana di Trevi: história, significado e simbolismo','5GT1Y02gMtQ','PT'],['Bernini e as esculturas antigas na Galleria Borghese','dXWLSl_C4X4','IT']],
 florenca:[['Os Médici: a família que dominou a Florença renascentista','r0_x5no7mUw','PT'],['Brunelleschi e a cúpula da catedral de Florença','QCOQ7jDtkzU','EN'],['O Davi de Michelangelo e a República Florentina','QdlP8ai8trw','EN'],['Florença, tesouro do Renascimento (Wonders of Italy)','4JSoEEPp530','EN']],
 veneza:[['Veneza: a história de uma cidade que desafia a geografia','8CXP_-Ehz2g','PT'],['Por que chamavam a República de Veneza de Sereníssima?','4ZYq6xMWNPw','PT'],['A história de como Veneza foi construída','Qg2R3syTHnw','PT'],['Burano e Torcello: as ilhas que você deve conhecer','hQ7UEewupvs','PT'],['Como era Veneza em 1500, reconstrução por IA','d4UgYkSuA58','PT']],
 milao:[['A Última Ceia e seus mistérios (Fome de Saber)','yvFtJIpQlY4','PT'],['Os segredos escondidos em A Última Ceia','W3U_otKZ_8g','PT'],['Como é ver a Última Ceia ao vivo, em Milão','lswzfKFCeC8','PT'],['Leonardo da Vinci, o homem que inventou o futuro','3iGPclknn_8','PT']],
 paris:[['A Torre Eiffel, a torre de todos os desafios (documentário)','zhBeGqhGyz8','FR'],['Construindo a Torre Eiffel','pLtAwl7WSLM','EN'],['Como o roubo da Mona Lisa a tornou a pintura mais famosa','7rjVxAgs2Z4','PT'],['Museu do Louvre: guia completo com dicas','Rk9tT0Waj08','PT'],['A história do Louvre (The Louvre Museum Story)','s22q7TcRgwY','EN']]
};

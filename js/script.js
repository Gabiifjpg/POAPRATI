
/* ==========================================
   POA PRA TI
   CALENDÁRIO + EVENTOS + CATEGORIAS
   PERÍODO: 07/12/2026 ATÉ 31/01/2027
========================================== */


// ==========================================
// 1. ELEMENTOS DO HTML
// ==========================================

const calendarioDias = document.querySelector("#calendarioDias");
const mesAno = document.querySelector("#mesAno");
const dataSelecionada = document.querySelector("#dataSelecionada");
const listaEventosDia = document.querySelector("#listaEventosDia");

const mesAnterior = document.querySelector("#mesAnterior");
const proximoMes = document.querySelector("#proximoMes");

const anoRodape = document.querySelector("#ano");


// ==========================================
// 2. CONFIGURAÇÕES DO CALENDÁRIO
// ==========================================

const dataInicio = "2026-12-07";
const dataFim = "2027-01-31";

const meses = [
    {
        ano: 2026,
        mes: 11,
        nome: "Dezembro"
    },
    {
        ano: 2027,
        mes: 0,
        nome: "Janeiro"
    }
];

let mesAtual = 0;
let dataAtual = "2026-12-07";
let categoriaSelecionada = null;


// ANO AUTOMÁTICO NO RODAPÉ

if (anoRodape) {
    anoRodape.textContent = new Date().getFullYear();
}


// ==========================================
// 3. CADASTRO DOS EVENTOS REAIS
// ==========================================

// Categorias:
// musica
// gastronomia
// cultura
// lazer
//
// Eventos com inicio e fim representam
// programações recorrentes divulgadas
// para todas as datas do intervalo.
// Os horários de visitação devem ser
// conferidos com cada estabelecimento.

const eventos = [

    // ======================================
    // EXPOSIÇÕES E ATIVIDADES RECORRENTES
    // ======================================

    {
        nome: "Visitação Interna do Avião Varig DC-3",
        inicio: "2026-12-07",
        fim: "2027-01-31",
        local: "Boulevard Laçador",
        horario: "Consultar horário de visitação",
        preco: "Gratuito",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/evento/visitacao-interna-do-aviao-varig-dc-3-d928cd",
        recorrente: true
    },

    {
        nome: "Exposição: Rochelle Costi – Tudo é Rua",
        inicio: "2026-12-07",
        fim: "2027-01-31",
        local: "MAC RS",
        horario: "Consultar horário de visitação",
        preco: "Gratuito",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/evento/exposicao-rochelle-costi-tudo-e-rua-mac-rs-porto-alegre-70d230",
        recorrente: true
    },

    {
        nome: "Iberê Camargo: quem sabe, o tempo…",
        inicio: "2026-12-07",
        fim: "2027-01-31",
        local: "Fundação Iberê Camargo",
        horario: "Consultar horário de visitação",
        preco: "Consultar bilheteria",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/evento/ibere-camargo-quem-sabe-o-tempo-8dc37c",
        recorrente: true
    },


    // ======================================
    // DEZEMBRO DE 2026
    // ======================================

    {
        nome: "Festival Carrossel Cultural",
        inicio: "2026-12-07",
        fim: "2026-12-13",
        local: "Centro Cultural Matriz Capoeira",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/evento/festival-carrossel-cultural-a5bd08"
    },

    {
        nome: "Concerto do Projeto Orquestra Jovem",
        inicio: "2026-12-08",
        fim: "2026-12-08",
        local: "Teatro Simões Lopes Neto – Multipalco Eva Sopher",
        horario: "Consultar organização",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Alexandre Pires – Pagonejo Bão",
        inicio: "2026-12-10",
        fim: "2026-12-10",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Grupo Tholl em A Noite de Natal",
        inicio: "2026-12-10",
        fim: "2026-12-10",
        local: "Teatro do Bourbon Country",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Lagum – Em Todo Lugar",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Gaby Amarantos",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Ivan Lins 80 Anos – Um Presente de Natal",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Teatro do Bourbon Country",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Sombras e Superação",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Casa da OSPA",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Samba de Viola de Porto Alegre",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Go Prime CT",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Caravana de Natal Coca-Cola",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Viva Open Mall",
        horario: "Consultar programação",
        preco: "Gratuito",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Tour POA Mal Assombrada",
        inicio: "2026-12-11",
        fim: "2026-12-11",
        local: "Porto Alegre",
        horario: "18h45",
        preco: "Consultar organização",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Rap In Cena Festival 2026",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Parque Maurício Sirotsky Sobrinho – Harmonia",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Roberto Carlos",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Fly 51",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "POA in Drag – 2ª edição",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Travessa Passarinho",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "GIANA – Turnê Felídia",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Espaço 373",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Garimpa Porto Alegre",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Vila Flores",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Brick de Desapegos e Feira Me Gusta – Edição de Natal",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Viaduto Otávio Rocha",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Bellaqeva",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Eureka!",
        inicio: "2026-12-12",
        fim: "2026-12-12",
        local: "Teatro do Bourbon Country",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Simone em Porto Alegre",
        inicio: "2026-12-13",
        fim: "2026-12-13",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "ANTES DO SILÊNCIO – La voix humaine e Erwartung",
        inicio: "2026-12-13",
        fim: "2026-12-13",
        local: "Theatro São Pedro",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Samba na Praça",
        inicio: "2026-12-13",
        fim: "2026-12-13",
        local: "Praça Professor Saint-Pastous",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Brunch do LOOF – Food & Fun",
        inicio: "2026-12-13",
        fim: "2026-12-13",
        local: "LOOF – Food & Fun",
        horario: "Consultar organização",
        preco: "Consultar organização",
        categoria: "gastronomia",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Escola de Música The Flash – Ao Vivo",
        inicio: "2026-12-15",
        fim: "2026-12-15",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Valéria Barcellos – Ela",
        inicio: "2026-12-16",
        fim: "2026-12-16",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Super Duelo de Pianos",
        inicio: "2026-12-17",
        fim: "2026-12-17",
        local: "Hall do Encouraçado Butikin",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Reggae Afu – A Nova Festa de Reggae do Opinião",
        inicio: "2026-12-18",
        fim: "2026-12-18",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Candlelight: Clássicos de Natal",
        inicio: "2026-12-18",
        fim: "2026-12-18",
        local: "Teatro CIEE",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Reverb Poesia",
        inicio: "2026-12-18",
        fim: "2026-12-18",
        local: "Teatro de Câmara Túlio Piva",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Universo Alegria 2026",
        inicio: "2026-12-19",
        fim: "2026-12-19",
        local: "Arena do Grêmio",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Maria Rita",
        inicio: "2026-12-19",
        fim: "2026-12-19",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Concerto de Natal",
        inicio: "2026-12-19",
        fim: "2026-12-19",
        local: "Casa da OSPA",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "AGRIDOCE – Poesias colhidas à margem da montanha",
        inicio: "2026-12-19",
        fim: "2026-12-19",
        local: "Livraria BANCABERTA",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Baile Emo – Sad Xmas 2026",
        inicio: "2026-12-19",
        fim: "2026-12-19",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Baile Charme RS – Jingle Black",
        inicio: "2026-12-20",
        fim: "2026-12-20",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Marcito Castro – O Show de um Milhão",
        inicio: "2026-12-20",
        fim: "2026-12-20",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Jantar de Natal – Hotel Deville Prime",
        inicio: "2026-12-24",
        fim: "2026-12-24",
        local: "Hotel Deville Prime Porto Alegre",
        horario: "Consultar organização",
        preco: "Consultar organização",
        categoria: "gastronomia",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Natal e Réveillon 2026 – Hilton Porto Alegre",
        inicio: "2026-12-24",
        fim: "2026-12-31",
        local: "Hilton Porto Alegre",
        horario: "Consultar programação",
        preco: "Consultar organização",
        categoria: "gastronomia",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Corrida das Blogueiras 8 – Watch Party",
        inicio: "2026-12-29",
        fim: "2026-12-29",
        local: "Teatro do Bourbon Country",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Réveillon 2027 – Grêmio Náutico União",
        inicio: "2026-12-31",
        fim: "2026-12-31",
        local: "GNU – Sede Alto Petrópolis",
        horario: "Consultar organização",
        preco: "Consultar organização",
        categoria: "lazer",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },

    {
        nome: "Ceia de Réveillon 2027",
        inicio: "2026-12-31",
        fim: "2026-12-31",
        local: "360 POA Gastrobar",
        horario: "Consultar organização",
        preco: "Consultar organização",
        categoria: "gastronomia",
        link: "https://www.eventospoa.com.br/agenda/dezembro"
    },


    // ======================================
    // JANEIRO DE 2027
    // ======================================

    {
        nome: "Porto Verão Alegre 2027",
        inicio: "2027-01-06",
        fim: "2027-01-31",
        local: "Diferentes espaços culturais de Porto Alegre",
        horario: "Conforme o espetáculo",
        preco: "Ingressos a partir de R$ 25",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/",
        recorrente: true
    },

    {
        nome: "Alta Sociedade",
        inicio: "2027-01-06",
        fim: "2027-01-07",
        local: "Theatro São Pedro",
        horario: "20h",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Contrato – Cláusulas Não Discutidas",
        inicio: "2027-01-06",
        fim: "2027-01-07",
        local: "Teatro Oficina Olga Reverbel",
        horario: "19h",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Os Fagundes – Filho de Bagre, Peixinho É",
        inicio: "2027-01-07",
        fim: "2027-01-08",
        local: "Teatro Bancários RS",
        horario: "20h",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Rock Venom #22",
        inicio: "2027-01-09",
        fim: "2027-01-09",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/janeiro"
    },

    {
        nome: "O Motociclista no Globo da Morte",
        inicio: "2027-01-12",
        fim: "2027-01-13",
        local: "Theatro São Pedro",
        horario: "20h",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Sinfonia dos Esquecidos",
        inicio: "2027-01-12",
        fim: "2027-01-13",
        local: "Teatro Oficina Olga Reverbel",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Segunda Chance – Nany People",
        inicio: "2027-01-13",
        fim: "2027-01-14",
        local: "Teatro Unisinos",
        horario: "20h30",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Vulto – City in Dust",
        inicio: "2027-01-15",
        fim: "2027-01-15",
        local: "Bar Opinião",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/janeiro"
    },

    {
        nome: "O Novo Nando Vem Aí",
        inicio: "2027-01-15",
        fim: "2027-01-15",
        local: "Teatro Renascença",
        horario: "20h30",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Il Primo Miracolo",
        inicio: "2027-01-16",
        fim: "2027-01-17",
        local: "Teatro Simões Lopes Neto",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Carmen Monarcha",
        inicio: "2027-01-17",
        fim: "2027-01-17",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/janeiro"
    },

    {
        nome: "A Pediatra",
        inicio: "2027-01-19",
        fim: "2027-01-20",
        local: "Teatro Simões Lopes Neto",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Golden Era Brasil",
        inicio: "2027-01-21",
        fim: "2027-01-21",
        local: "Auditório Araújo Vianna",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/janeiro"
    },

    {
        nome: "Ausência Íntima – Meus Amigos Cantam Meu Pai",
        inicio: "2027-01-21",
        fim: "2027-01-21",
        local: "Theatro São Pedro",
        horario: "20h",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Eu Sempre Soube",
        inicio: "2027-01-21",
        fim: "2027-01-22",
        local: "Consultar espaço na programação oficial",
        horario: "Consultar programação",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Eu Sou Minha Própria Mulher",
        inicio: "2027-01-22",
        fim: "2027-01-22",
        local: "Teatro Unisinos",
        horario: "20h30",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "O Corpo Como Espaço Cênico",
        inicio: "2027-01-26",
        fim: "2027-01-26",
        local: "Teatro de Arena",
        horario: "18h às 21h",
        preco: "Gratuito",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Morri, Mas Estou Bem! (Só Não Gostei da Fila!)",
        inicio: "2027-01-28",
        fim: "2027-01-29",
        local: "Teatro Renascença",
        horario: "20h30",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Melhor de Mim",
        inicio: "2027-01-28",
        fim: "2027-01-28",
        local: "Teatro Unisinos",
        horario: "20h30",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    },

    {
        nome: "Summer Reggae – The Wailers + Pato Banton",
        inicio: "2027-01-28",
        fim: "2027-01-28",
        local: "Auditório Araújo Vianna",
        horario: "21h",
        preco: "Consultar ingressos",
        categoria: "musica",
        link: "https://www.eventospoa.com.br/agenda/janeiro"
    },

    {
        nome: "Soa Como Caos: Uma Travessia",
        inicio: "2027-01-30",
        fim: "2027-01-30",
        local: "Teatro Bruno Kiefer",
        horario: "20h",
        preco: "Consultar ingressos",
        categoria: "cultura",
        link: "https://portoveraoalegre.com.br/"
    }

];


// ==========================================
// 4. FORMATAÇÃO DE DATAS
// ==========================================

function formatarData(ano, mes, dia) {

    return `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

}


function formatarDataBonita(data) {

    const [ano, mes, dia] = data.split("-").map(Number);

    return new Date(ano, mes - 1, dia).toLocaleDateString(
        "pt-BR",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );

}


// ==========================================
// 5. VERIFICAR EVENTOS
// ==========================================

function eventoDaCategoria(evento) {

    return !categoriaSelecionada ||
        evento.categoria === categoriaSelecionada;

}


function eventoOcorreNaData(evento, data) {

    return data >= evento.inicio &&
           data <= evento.fim;

}


function eventosDaData(data) {

    return eventos.filter(evento => {

        return eventoOcorreNaData(evento, data) &&
               eventoDaCategoria(evento);

    });

}


// ==========================================
// 6. MOSTRAR CALENDÁRIO
// ==========================================

function mostrarCalendario() {

    const anoAtual = meses[mesAtual].ano;
    const mes = meses[mesAtual].mes;

    mesAno.textContent = `${meses[mesAtual].nome} ${anoAtual}`;

    calendarioDias.innerHTML = "";

    const primeiroDia = new Date(anoAtual, mes, 1).getDay();

    const quantidadeDias = new Date(
        anoAtual,
        mes + 1,
        0
    ).getDate();


    // ESPAÇOS ANTES DO PRIMEIRO DIA

    for (let i = 0; i < primeiroDia; i++) {

        const vazio = document.createElement("span");

        calendarioDias.appendChild(vazio);

    }


    // CRIAR OS DIAS

    for (let dia = 1; dia <= quantidadeDias; dia++) {

        const data = formatarData(anoAtual, mes, dia);

        const botao = document.createElement("button");

        botao.textContent = dia;

        botao.classList.add("dia-calendario");


        // LIMITAR O PERÍODO

        if (data < dataInicio || data > dataFim) {

            botao.disabled = true;

        }


        // MARCAR DIAS COM EVENTOS

        if (eventosDaData(data).length > 0) {

            botao.classList.add("tem-evento");

        }


        // MARCAR DIA SELECIONADO

        if (data === dataAtual) {

            botao.classList.add("selecionado");

        }


        // CLICAR NO DIA

        botao.addEventListener("click", () => {

            dataAtual = data;

            mostrarCalendario();

            mostrarEventos();

        });


        calendarioDias.appendChild(botao);

    }


    // CONTROLE DOS MESES

    mesAnterior.disabled = mesAtual === 0;

    proximoMes.disabled = mesAtual === 1;

}


// ==========================================
// 7. CRIAR CARD DE EVENTO
// ==========================================

function criarCardEvento(evento, dataExibida) {

    const card = document.createElement("article");

    card.classList.add("evento-agenda");


    // TÍTULO

    const titulo = document.createElement("h4");

    titulo.textContent = evento.nome;


    // CATEGORIA

    const categoria = document.createElement("p");

    const nomesCategorias = {

        musica: "Música",
        gastronomia: "Gastronomia",
        cultura: "Cultura",
        lazer: "Lazer"

    };

    categoria.textContent =
        `Categoria: ${nomesCategorias[evento.categoria]}`;


    // DATA

    const dataEvento = document.createElement("p");

    if (evento.recorrente) {

        dataEvento.textContent =
            `Período: ${formatarDataBonita(evento.inicio)} até ${formatarDataBonita(evento.fim)}`;

    } else if (evento.inicio === evento.fim) {

        dataEvento.textContent =
            `Data: ${formatarDataBonita(evento.inicio)}`;

    } else {

        dataEvento.textContent =
            `Período: ${formatarDataBonita(evento.inicio)} até ${formatarDataBonita(evento.fim)}`;

    }


    // LOCAL

    const local = document.createElement("p");

    local.textContent = `⌖ ${evento.local}`;


    // HORÁRIO

    const horario = document.createElement("p");

    horario.textContent = `◷ ${evento.horario}`;


    // PREÇO

    const preco = document.createElement("p");

    preco.textContent = `Ingresso: ${evento.preco}`;


    card.append(
        titulo,
        categoria,
        dataEvento,
        local,
        horario,
        preco
    );


    // LINK

    if (evento.link) {

        const link = document.createElement("a");

        link.href = evento.link;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = "MAIS INFORMAÇÕES ↗";

        card.appendChild(link);

    }


    return card;

}


// ==========================================
// 8. MOSTRAR EVENTOS DO DIA
// ==========================================

function mostrarEventos() {

    dataSelecionada.textContent =
        formatarDataBonita(dataAtual);

    listaEventosDia.innerHTML = "";

    const encontrados = eventosDaData(dataAtual);


    // NENHUM EVENTO

    if (encontrados.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.classList.add("sem-eventos");

        mensagem.textContent =
            "Não encontramos eventos confirmados para esta data.";

        listaEventosDia.appendChild(mensagem);

        return;

    }


    // MOSTRAR EVENTOS

    encontrados.forEach(evento => {

        const card = criarCardEvento(evento, dataAtual);

        listaEventosDia.appendChild(card);

    });

}


// ==========================================
// 9. MOSTRAR EVENTOS POR CATEGORIA
// ==========================================

function mostrarEventosCategoria(categoria) {

    categoriaSelecionada = categoria;

    const nomes = {

        musica: "Música",
        gastronomia: "Gastronomia",
        cultura: "Cultura",
        lazer: "Lazer"

    };


    dataSelecionada.textContent =
        `Eventos de ${nomes[categoria]}`;

    listaEventosDia.innerHTML = "";


    // BUSCAR EVENTOS DA CATEGORIA

    const encontrados = eventos.filter(evento => {

        return eventoDaCategoria(evento) &&
               evento.fim >= dataInicio &&
               evento.inicio <= dataFim;

    });


    // ORGANIZAR POR DATA

    encontrados.sort((a, b) => {

        return a.inicio.localeCompare(b.inicio);

    });


    // NENHUM EVENTO

    if (encontrados.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.classList.add("sem-eventos");

        mensagem.textContent =
            "Não encontramos eventos confirmados nesta categoria.";

        listaEventosDia.appendChild(mensagem);

    }


    // MOSTRAR CARDS

    encontrados.forEach(evento => {

        const card = criarCardEvento(evento, evento.inicio);

        listaEventosDia.appendChild(card);

    });


    mostrarCalendario();

}


// ==========================================
// 10. CLIQUES NAS QUATRO CATEGORIAS
// ==========================================

const botoesCategorias =
    document.querySelectorAll("[data-categoria]");

botoesCategorias.forEach(botao => {

    botao.addEventListener("click", () => {

        const categoria = botao.dataset.categoria;

        mostrarEventosCategoria(categoria);

        document.querySelector("#eventos").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==========================================
// 11. MOSTRAR TODOS OS EVENTOS
// ==========================================

function mostrarTodosEventos() {

    categoriaSelecionada = null;

    dataSelecionada.textContent = "Todos os eventos";

    listaEventosDia.innerHTML = "";


    const encontrados = [...eventos].sort((a, b) => {

        return a.inicio.localeCompare(b.inicio);

    });


    encontrados.forEach(evento => {

        const card = criarCardEvento(evento, evento.inicio);

        listaEventosDia.appendChild(card);

    });


    mostrarCalendario();

}


// ==========================================
// 12. NAVEGAÇÃO ENTRE OS MESES
// ==========================================

mesAnterior.addEventListener("click", () => {

    if (mesAtual > 0) {

        mesAtual--;

        dataAtual = "2026-12-07";

        categoriaSelecionada = null;

        mostrarCalendario();

        mostrarEventos();

    }

});


proximoMes.addEventListener("click", () => {

    if (mesAtual < 1) {

        mesAtual++;

        dataAtual = "2027-01-01";

        categoriaSelecionada = null;

        mostrarCalendario();

        mostrarEventos();

    }

});


// ==========================================
// 13. MENU DE EVENTOS
// ==========================================

document.querySelectorAll('.menu a[href="#eventos"]').forEach(link => {

    link.addEventListener("click", () => {

        mostrarTodosEventos();

    });

});


// ==========================================
// 14. INICIAR O CALENDÁRIO
// ==========================================

mostrarCalendario();

mostrarEventos();

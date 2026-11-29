// As 25 quadras do site. São quadras reais de São Paulo, pesquisadas no Google Maps
// e nos sites oficiais em 21/11/2026.
// Preço: só a SilverGold publica o valor. Nas outras usamos um preço de exemplo
// (precoReal: false) e a tela avisa isso.
import type { Quadra } from "../types/Quadra";

const siteOficial = (nome: string) => `Foto: site oficial da ${nome}`;
const googleMaps = (nome: string) => `Foto: perfil da ${nome} no Google Maps`;

export const quadrasIniciais: Quadra[] = [
  {
    id: 1, nome: "Rolley Ball", esportes: ["society"],
    bairro: "Santo Amaro", zona: "Sul", endereco: "R. Galeno de Castro, 479 - Santo Amaro",
    coberta: null, piso: "Grama sintética",
    vestiario: true, estacionamento: null, preco: 160, precoReal: false,
    horario: "Seg. a sex. 09h–23h · Sáb. 09h–18h · Dom. 08h–16h",
    fotos: ["1-rolley-ball-1.jpg"], creditoFoto: googleMaps("Rolley Ball"),
  },
  {
    id: 2, nome: "Arena Soccer Grass", esportes: ["society"],
    bairro: "Santo Amaro", zona: "Sul", endereco: "Av. Guido Caloi, 701 - Santo Amaro",
    coberta: null, piso: "Grama sintética",
    vestiario: true, estacionamento: true, preco: 180, precoReal: false,
    horario: "Consulte a quadra (sáb. até 18h)",
    fotos: ["2-arena-soccer-grass-1.jpg"], creditoFoto: siteOficial("Arena Soccer Grass"),
  },
  {
    id: 3, nome: "Playball Pompeia", esportes: ["society"],
    bairro: "Pompeia", zona: "Oeste", endereco: "Av. Nicolas Boer, 66 - Pompeia",
    coberta: null, piso: "Grama sintética",
    vestiario: null, estacionamento: null, preco: 170, precoReal: false,
    horario: "Seg. a sex. 08h–01h · Sáb. 08h–00h · Dom. 08h–19h",
    fotos: ["3-playball-pompeia-1.jpg"], creditoFoto: googleMaps("Playball Pompeia"),
  },
  {
    id: 4, nome: "Arena Flash Ball Society", esportes: ["society"],
    bairro: "Vila Guilherme", zona: "Norte", endereco: "R. Amazonas da Silva, 23 - Vila Guilherme",
    coberta: null, piso: "Grama sintética",
    vestiario: null, estacionamento: true, preco: 150, precoReal: false,
    horario: "Seg. a sex. 16h–02h · Sáb. 07h–21h30 · Dom. 07h–15h",
    fotos: ["4-arena-flash-ball-society-1.jpg"], creditoFoto: googleMaps("Arena Flash Ball Society"),
  },
  {
    id: 5, nome: "BR Arena Pinheiros", esportes: ["society"],
    bairro: "Pinheiros", zona: "Oeste", endereco: "R. Artur de Azevedo, 01 - Pinheiros",
    coberta: null, piso: "Grama sintética",
    vestiario: null, estacionamento: null, preco: 190, precoReal: false,
    horario: "Seg. a sex. 09h–00h · Sáb. e dom. 07h–17h",
    fotos: ["5-br-arena-pinheiros-1.jpg"], creditoFoto: googleMaps("BR Arena Pinheiros"),
  },
  {
    id: 6, nome: "Penha Futebol Society", esportes: ["society"],
    bairro: "Vila Beatriz (Penha)", zona: "Leste", endereco: "R. Alvinópolis, 453 - Vila Beatriz",
    coberta: false, piso: "Grama sintética",
    vestiario: null, estacionamento: null, preco: 140, precoReal: false,
    horario: "Seg. a sex. 08h–00h · Sáb. 07h–22h · Dom. 07h–14h",
    fotos: ["6-penha-futebol-society-1.jpg"], creditoFoto: googleMaps("Penha Futebol Society"),
  },
  {
    id: 7, nome: "Power Sports", esportes: ["society", "tenis", "volei"],
    bairro: "Vila Moreira (Tatuapé)", zona: "Leste", endereco: "Av. Talma de Oliveira, 77 - Vila Moreira",
    coberta: true, piso: "Grama sintética",
    vestiario: true, estacionamento: true, preco: 170, precoReal: false,
    horario: "Seg. a sex. 09h–00h · Sáb. 08h–19h · Dom. 08h–14h",
    fotos: ["7-power-sports-1.jpg", "7-power-sports-2.jpg"], creditoFoto: siteOficial("Power Sports"),
  },
  {
    id: 8, nome: "SilverGold Academia de Esportes", esportes: ["futsal", "volei"],
    bairro: "Vila Maria Alta", zona: "Norte", endereco: "Praça Yedo, 136 - Vila Maria Alta",
    coberta: true, piso: "Taco de madeira",
    vestiario: true, estacionamento: null, preco: 175, precoReal: true,
    horario: "Seg. a sex. 16h–23h · Sáb. 09h–21h · Dom. 07h–16h",
    fotos: ["8-silvergold-academia-de-esportes-1.jpg", "8-silvergold-academia-de-esportes-2.jpg"],
    creditoFoto: siteOficial("SilverGold Academia de Esportes"),
  },
  {
    id: 9, nome: "Quadras Cobertas de Futsal e Vôlei", esportes: ["futsal", "volei"],
    bairro: "Vila Pirajussara", zona: "Oeste", endereco: "R. Martinho Vaz de Barros, 248 - Vila Pirajussara",
    coberta: true, piso: "Não informado",
    vestiario: true, estacionamento: null, preco: 150, precoReal: false,
    horario: "Ter., qua., sex. e sáb. 08h–23h · Dom. 08h–20h",
    fotos: ["9-quadras-cobertas-futsal-e-volei-1.jpg"], creditoFoto: googleMaps("Quadras Cobertas de Futsal e Vôlei"),
  },
  {
    id: 10, nome: "Arena Futsal e Voley", esportes: ["futsal", "volei"],
    bairro: "Belenzinho", zona: "Leste", endereco: "R. Toledo Barbosa, 542 - Belenzinho",
    coberta: true, piso: "Não informado",
    vestiario: null, estacionamento: null, preco: 140, precoReal: false,
    horario: "Consulte a quadra",
    fotos: ["10-arena-futsal-e-voley-1.jpg"], creditoFoto: googleMaps("Arena Futsal e Voley"),
  },
  {
    id: 11, nome: "Quadra Kalala", esportes: ["futsal"],
    bairro: "Vila Paulistânia", zona: "Leste", endereco: "Rua Alberto Williams, 6 - Vila Paulistânia",
    coberta: null, piso: "Não informado",
    vestiario: null, estacionamento: null, preco: 120, precoReal: false,
    horario: "Todos os dias 08h–00h",
    fotos: ["11-quadra-kalala-1.jpg"], creditoFoto: googleMaps("Quadra Kalala"),
  },
  {
    id: 12, nome: "Tennis Lounge Moema", esportes: ["tenis"],
    bairro: "Moema", zona: "Sul", endereco: "Alameda dos Maracatins, 1681 - Moema",
    coberta: null, piso: "Saibro ou rápida",
    vestiario: true, estacionamento: null, preco: 130, precoReal: false,
    horario: "Seg. a sex. 06h–00h · Sáb. e dom. 07h–22h",
    fotos: ["12-tennis-lounge-moema-1.jpg"], creditoFoto: googleMaps("Tennis Lounge Moema"),
  },
  {
    id: 13, nome: "Top One Tennis", esportes: ["tenis"],
    bairro: "Indianópolis", zona: "Sul", endereco: "Av. Indianópolis, 647 - Indianópolis",
    coberta: null, piso: "Saibro",
    vestiario: true, estacionamento: null, preco: 120, precoReal: false,
    horario: "Seg. a sex. 06h–22h · Sáb. 07h–17h · Dom. 07h–14h",
    fotos: ["13-top-one-tennis-1.jpg"], creditoFoto: siteOficial("Top One Tennis"),
  },
  {
    id: 14, nome: "PlayTennis Santana", esportes: ["tenis"],
    bairro: "Santana", zona: "Norte", endereco: "R. Bento de Alvarenga, 15 - Santana",
    coberta: true, piso: "Saibro",
    vestiario: null, estacionamento: null, preco: 110, precoReal: false,
    horario: "Seg. a sex. 07h–22h · Sáb. 08h–20h · Dom. 08h–18h",
    fotos: ["14-playtennis-santana-1.jpg"], creditoFoto: siteOficial("PlayTennis (unidade Santana)"),
  },
  {
    id: 15, nome: "PlayTennis Nova Ipiranga", esportes: ["tenis"],
    bairro: "Ipiranga", zona: "Sul", endereco: "Rua Costa Aguiar, 490 - Ipiranga",
    coberta: true, piso: "Saibro",
    vestiario: null, estacionamento: null, preco: 110, precoReal: false,
    horario: "Seg. a sex. 06h30–23h · Sáb. 08h–20h · Dom. 08h–18h",
    fotos: ["15-playtennis-nova-ipiranga-1.jpg"], creditoFoto: siteOficial("PlayTennis (unidade Nova Ipiranga)"),
  },
  {
    id: 16, nome: "Saúde Beach Arena", esportes: ["beach-tennis", "volei"],
    bairro: "Vila Gumercindo (Saúde)", zona: "Sul", endereco: "Rua Dom Pero Sardinha, 45 - Vila Gumercindo",
    coberta: null, piso: "Areia",
    vestiario: null, estacionamento: null, preco: 130, precoReal: false,
    horario: "Consulte a quadra (sáb. até 22h)",
    fotos: ["16-saude-beach-arena-1.jpg"], creditoFoto: googleMaps("Saúde Beach Arena"),
  },
  {
    id: 17, nome: "Klabin Beach Sports", esportes: ["beach-tennis", "volei"],
    bairro: "Ipiranga", zona: "Sul", endereco: "R. Agostinho Gomes, 2356 - Ipiranga",
    coberta: null, piso: "Areia",
    vestiario: null, estacionamento: null, preco: 140, precoReal: false,
    horario: "Seg. a sex. 07h–23h · Sáb. 08h–22h · Dom. 09h–20h",
    fotos: ["17-klabin-beach-sports-1.jpg"], creditoFoto: googleMaps("Klabin Beach Sports"),
  },
  {
    id: 18, nome: "Bora Bora Beach Sports", esportes: ["beach-tennis"],
    bairro: "Vila Madalena", zona: "Oeste", endereco: "R. Girassol, 77 - Vila Madalena",
    coberta: false, piso: "Areia",
    vestiario: true, estacionamento: null, preco: 150, precoReal: false,
    horario: "Seg. a sex. 07h–23h · Sáb. 07h–21h · Dom. 07h–18h",
    fotos: ["18-bora-bora-beach-sports-1.jpg"], creditoFoto: googleMaps("Bora Bora Beach Sports"),
  },
  {
    id: 19, nome: "Villa Beach Sports", esportes: ["beach-tennis"],
    bairro: "Vila Mariana", zona: "Sul", endereco: "Travessa Luiz Puglisi, 56 - Vila Mariana",
    coberta: null, piso: "Areia",
    vestiario: null, estacionamento: null, preco: 130, precoReal: false,
    horario: "Todos os dias 09h–22h",
    fotos: ["19-villa-beach-sports-1.jpg"], creditoFoto: googleMaps("Villa Beach Sports"),
  },
  {
    id: 20, nome: "Arena Tatuapraia", esportes: ["beach-tennis"],
    bairro: "Parque São Jorge", zona: "Leste", endereco: "R. São Felipe, 597 - Parque São Jorge",
    coberta: null, piso: "Areia",
    vestiario: null, estacionamento: null, preco: 120, precoReal: false,
    horario: "Consulte a quadra (sáb. até 20h)",
    fotos: ["20-arena-tatuapraia-1.jpg"], creditoFoto: googleMaps("Arena Tatuapraia"),
  },
  {
    id: 21, nome: "Esporte Conviver", esportes: ["basquete", "futsal", "volei"],
    bairro: "Penha de França", zona: "Leste", endereco: "R. Padre Benedito de Camargo, 573 - Penha de França",
    coberta: null, piso: "Não informado",
    vestiario: null, estacionamento: true, preco: 130, precoReal: false,
    horario: "Seg. a sex. a partir das 08h ou 13h · Sáb. 07h30–13h30 · Dom. fechado",
    fotos: ["21-esporte-conviver-1.jpg"], creditoFoto: googleMaps("Esporte Conviver"),
  },
  {
    id: 22, nome: "CDC Vila Clementino", esportes: ["basquete", "volei", "futsal"],
    bairro: "Vila Clementino", zona: "Sul", endereco: "R. Dr. Diogo de Faria, 1084 - Vila Clementino",
    coberta: true, piso: "Não informado",
    vestiario: null, estacionamento: true, preco: 100, precoReal: false,
    horario: "Todos os dias 08h–22h",
    fotos: ["22-cdc-vila-clementino-1.jpg"], creditoFoto: googleMaps("CDC Vila Clementino"),
  },
  {
    id: 23, nome: "Baska na Tancredo", esportes: ["basquete"],
    bairro: "Vila da Saúde", zona: "Sul", endereco: "R. Abagiba, 30 - Vila da Saúde",
    coberta: false, piso: "Não informado",
    vestiario: false, estacionamento: true, preco: 0, precoReal: true,
    horario: "Quadra pública",
    fotos: ["23-baska-na-tancredo-1.jpg"], creditoFoto: googleMaps("Baska na Tancredo"),
  },
  {
    id: 24, nome: "Quadra Basquete Tiquatira", esportes: ["basquete"],
    bairro: "Penha (Parque Tiquatira)", zona: "Leste", endereco: "Av. Gov. Carvalho Pinto, 879 - Penha",
    coberta: false, piso: "Não informado",
    vestiario: false, estacionamento: null, preco: 0, precoReal: true,
    horario: "Aberta 24 horas (quadra pública)",
    fotos: ["24-quadra-basquete-tiquatira-1.jpg"], creditoFoto: googleMaps("Quadra Basquete Tiquatira"),
  },
  {
    id: 25, nome: "Quadra Esportiva R7", esportes: ["handebol", "volei", "futsal"],
    bairro: "Parque Mandaqui", zona: "Norte", endereco: "R. Srg. João Joaquim Dias, 76 - Parque Mandaqui",
    coberta: null, piso: "Vinílico",
    vestiario: true, estacionamento: null, preco: 150, precoReal: false,
    horario: "Consulte a quadra (sáb. até 23h)",
    fotos: ["25-quadra-esportiva-r7-1.jpg"], creditoFoto: googleMaps("Quadra Esportiva R7"),
  },
];

// Procura uma quadra pelo id (usado nas telas de detalhe e reserva).
export function buscarQuadra(id: number) {
  return quadrasIniciais.find((quadra) => quadra.id === id);
}

// Link do Google Maps montado com o nome e o endereço.
export function linkDoMaps(quadra: Quadra) {
  const busca = encodeURIComponent(`${quadra.nome} ${quadra.endereco} São Paulo`);
  return `https://www.google.com/maps/search/?api=1&query=${busca}`;
}

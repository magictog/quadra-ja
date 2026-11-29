// Camada de serviço dos anúncios: o dono de uma quadra pede para entrar no site.
import { lerLista, salvarLista } from "./api";

export type Anuncio = {
  nomeQuadra: string;
  esporte: string;
  bairro: string;
  endereco: string;
  precoHora: number;
  contato: string;
};

export async function enviarAnuncio(anuncio: Anuncio) {
  salvarLista("anuncios", [...lerLista<Anuncio>("anuncios"), anuncio]);
}

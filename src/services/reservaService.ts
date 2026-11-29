// Camada de serviço das reservas: só este arquivo mexe nos dados guardados.
// Os componentes usam estas funções sem saber onde as reservas ficam.
import type { NovaReserva, Reserva } from "../types/Reserva";
import { lerLista, novoId, salvarLista } from "./api";

const RECURSO = "reservas";

export async function listarReservas() {
  return lerLista<Reserva>(RECURSO);
}

// Criar (era o POST): a reserva ganha um _id e entra no fim da lista.
export async function criarReserva(reserva: NovaReserva) {
  const criada: Reserva = { ...reserva, _id: novoId() };
  salvarLista(RECURSO, [...lerLista<Reserva>(RECURSO), criada]);
  return criada;
}

// Alterar (era o PUT): troca na lista só a reserva com aquele _id.
export async function alterarReserva(id: string, reserva: NovaReserva) {
  const alterada: Reserva = { ...reserva, _id: id };
  const lista = lerLista<Reserva>(RECURSO).map((item) => (item._id === id ? alterada : item));
  salvarLista(RECURSO, lista);
  return alterada;
}

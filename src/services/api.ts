// O "banco" do site, guardado no navegador (localStorage).
// Começamos com o CrudCrud, como na aula, mas ele saiu do ar. Cada recurso
// (reservas, usuarios, anuncios) virou uma lista salva no navegador.
// As funções dos services continuam async: os contexts e as telas não mudaram.

export function lerLista<T>(recurso: string): T[] {
  const salvo = localStorage.getItem(recurso);
  return salvo ? (JSON.parse(salvo) as T[]) : [];
}

export function salvarLista<T>(recurso: string, lista: T[]) {
  localStorage.setItem(recurso, JSON.stringify(lista));
}

// Cria um _id único, no mesmo formato de texto que o CrudCrud devolvia
export function novoId() {
  return crypto.randomUUID().replace(/-/g, "");
}

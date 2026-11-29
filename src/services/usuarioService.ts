// Camada de serviço dos usuários (cadastro, login e edição do perfil).
import type { NovoUsuario, Usuario } from "../types/Usuario";
import { lerLista, novoId, salvarLista } from "./api";

const RECURSO = "usuarios";

export async function cadastrarUsuario(usuario: NovoUsuario) {
  const criado: Usuario = { ...usuario, _id: novoId() };
  salvarLista(RECURSO, [...lerLista<Usuario>(RECURSO), criado]);
  return criado;
}

// Login simples, só para o trabalho: procura na lista o e-mail com a mesma senha.
// Num site real, quem confere a senha é o servidor.
export async function entrar(email: string, senha: string) {
  const usuario = lerLista<Usuario>(RECURSO).find(
    (item) => item.email === email && item.senha === senha,
  );
  return usuario ?? null;
}

export async function alterarUsuario(id: string, usuario: NovoUsuario) {
  const alterado: Usuario = { ...usuario, _id: id };
  const lista = lerLista<Usuario>(RECURSO).map((item) => (item._id === id ? alterado : item));
  salvarLista(RECURSO, lista);
  return alterado;
}

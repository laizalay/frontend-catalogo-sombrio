/* ==========================================================
   API — comunicação com o backend
   Todas as chamadas ficam reunidas aqui, para não espalhar
   endereços de servidor pelo meio das telas.
   ========================================================== */

const URL_BASE = "http://192.168.10.7:3000/api/fichas";

/* ----- LISTAR todas as fichas ----- */
export async function listarFichas() {
  const resposta = await fetch(URL_BASE);

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as fichas.");
  }

  return await resposta.json();
}

/* ----- CRIAR uma ficha ----- */
export async function criarFicha(ficha) {
  const resposta = await fetch(URL_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ficha)
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível criar a ficha.");
  }

  return await resposta.json();
}

/* ----- EDITAR uma ficha ----- */
export async function editarFicha(id, ficha) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ficha)
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível atualizar a ficha.");
  }

  return await resposta.json();
}

/* ----- EXCLUIR uma ficha ----- */
export async function excluirFicha(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "DELETE"
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível excluir a ficha.");
  }

  return await resposta.json();
}

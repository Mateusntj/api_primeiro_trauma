import { conection } from "./conection.js";

export async function listarAluno() {

    const comando = "select * from aluno";

    let [registro] =  await conection.query(comando)

    return registro;

}

export async function inserirAluno(novoAluno) {

    let comando = "insert into aluno (nome, email, data_nascimento, curso_id ) values (?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoAluno.nome, novoAluno.email, novoAluno.data_nascimento, novoAluno.curso_id ])

    return resultado.insertId;

}
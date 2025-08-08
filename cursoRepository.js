import { conection } from "./conection.js";

export async function listarCursos () {
    const comando = "select * from curso";

    let [registros] = await conection.query(comando)

    return registros;
   
}

export async function inserirCurso(novoCurso) {

    const comando = "insert into curso (nome, carga_horaria, area)  values (?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoCurso.nome, novoCurso.carga_horaria, novoCurso.area]);
    return resultado.insertId;
}

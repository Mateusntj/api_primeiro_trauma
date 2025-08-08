import { conection } from "./conection.js";

export async function listarLivros(){

    const comando = "select * from livros"

    const registro = await conection.query(comando)
    
    return registro;
}

export async function inserirLivros(novoLivro){

    const comando = "insert into livros (titulo, autor, ano_publicacao, genero, editora, preco) values (?, ?, ?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoLivro.titulo, novoLivro.autor, novoLivro.ano_publicacao, novoLivro.genero, novoLivro.editora, novoLivro.preco])
    return resultado.insertId;
}
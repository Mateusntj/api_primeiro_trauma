import { conection } from "./conection.js";

export async function listarTenis(){

    const comando = "select * from tenis2";

    let [registro] = await conection.query(comando)

    return registro;
}

export async function inserirTenis(novoTenis){

    let comando = "insert into tenis2 (nome, marca, cor, tamanho, preco, categoria, estoque) values (?,?,?,?,?,?,?)";

    let [resultado] = await conection.query(comando, [novoTenis.nome, novoTenis.marca, novoTenis.cor, novoTenis.tamanho, novoTenis.preco, novoTenis.categoria, novoTenis.estoque])
    return resultado.insertId;
}
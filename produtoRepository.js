import { conection } from "./conection.js";

export async function listarProdutos(){

    const comando = "select * from produtos";

    let [registro] = await conection.query(comando);
    return registro;

}

export async function inserirProdutos (novoProduto){

    let comando = "insert into produtos (id_produto, nome_produto, preco) values (?,?,?)";
    
    let [resultado] = await conection.query (comando, [novoProduto.id_produto, novoProduto.nome_produto, novoProduto.preco])
    return resultado.insertId;

}
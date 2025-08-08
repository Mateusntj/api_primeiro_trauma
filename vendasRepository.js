import { conection } from "./conection.js";

export async function listarVendas(){

    const comando = "select * from vendas";

    let [registro] = await conection.query(comando);

    return registro;
}

export async function inserirVendas(novoVenda){

    let comando = "insert into vendas (id_venda, data_venda, id_cliente, id_produto) values (?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoVenda.id_venda, novoVenda.data_venda, novoVenda.id_cliente, novoVenda.id_produto])
    return resultado.insertId;

}
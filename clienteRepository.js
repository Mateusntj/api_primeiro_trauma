import { conection } from "./conection.js";

export async function listarClientes(){

    const comando = "select * from clientes";

    let [registros] = await conection.query(comando)
    return registros;

}

export async function inserirClientes(novoCliente){

    const comando = "insert into clientes (id_cliente, nome) values (?, ?)";

    let [resultado] = await conection.query (comando , [novoCliente.id_cliente, novoCliente.nome])

    return resultado.insertId;
}
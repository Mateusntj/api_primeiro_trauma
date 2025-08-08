import { conection } from "./conection.js";

export async function listarMotos(){

    const comando = "select * from trabalhos_motos";

    let [registros] = await conection.query(comando)
    return registros;


}

export async function inserirMotos(novoMoto){

    const comando = "insert into trabalhos_motos (placa_moto, modelo, descricao_trabalho, data_entrada, status, valor) values (?,?,?,?,?,?)"

    let [resultado] = await conection.query( comando , [novoMoto.placa_moto, novoMoto.modelo, novoMoto.descricao_trabalho, novoMoto.data_entrada, novoMoto.status, novoMoto.valor])
    return resultado.insertId;
    
}
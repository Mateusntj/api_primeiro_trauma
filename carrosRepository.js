import { conection } from "./conection.js";


export async function listarCarros(){

    const comando = "select * from carros1"

    const registro = await conection.query(comando)

    return registro;
}

export async function inserirCarros(novoCarro){

    const comando = "insert into carros1 (id, Valor, Placa, modelo, ano_fabricacao, cor, ar_condicionado) values (?,?,?,?,?,?,?)"

    let [resultado] = await conection.query(comando, [novoCarro.id, novoCarro.Valor, novoCarro.Placa, novoCarro.modelo, novoCarro.ano_fabricacao, novoCarro.cor, novoCarro.ar_condicionado])
    return resultado.insertId;
}
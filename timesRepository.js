import { conection } from "./conection.js";

export async function listarTime(){

    const comando = "select * from times_futebol";

    let [registro] = await conection.query(comando)

    return registro;


}



export async function inserirTime(novoTime){

    let comando = "insert into times_futebol(nome, cidade, estado, pais, ano_fundacao, estadio, capacidade_estadio, tecnico, liga) values (?,?,?,?,?,?,?,?,?)";

    let [resultado] = await conection.query(comando , [novoTime.nome, novoTime.cidade, novoTime.estado, novoTime.pais, novoTime.ano_fundacao, novoTime.estadio, novoTime.capacidade_estadio, novoTime.tecnico, novoTime.liga])
    return resultado.insertId;
}
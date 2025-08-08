import { listarCarros, inserirCarros } from './carrosRepository.js';
import { listarLivros, inserirLivros } from './livrosRepository.js';
import { listarMotos, inserirMotos } from './motosRepository.js';
import { listarTime, inserirTime } from './timesRepository.js';
import { listarTenis, inserirTenis } from './tenisRepository.js';
import { listarVendas, inserirVendas } from './vendasRepository.js';
import { listarProdutos, inserirProdutos } from './produtoRepository.js';
import { listarClientes, inserirClientes } from './clienteRepository.js';
import { listarAluno, inserirAluno } from './alunoRepository.js';
import { listarCursos, inserirCurso } from './cursoRepository.js';

import express from 'express'
const api = express();
api.use(express.json());




api.get('/calculadora/somar/:num1/:num2', (req, resp) => {
  let n1 = Number(req.params.n1);
  let n2 = Number(req.params.n2);

  let soma = n1 + n2;


  resp.send({
    resultado: soma
  });
})

api.get('/calculadora/subtrair', (req,resp) => {

    let n1= Number(req.query.n1)
    let n2= Number(req.query.n2)

    let subtrair = n1 - n2;

    resp.send({
        resultado: subtrair
    })

});



    api.post('/calculadora/dividir', (req,resp) => {
        let dados = req.body;
   
        let dividir = dados.n1 / dados.n2;

        resp.send ({
            resultado : dividir
        })
        });

        //1) TABELA = CURSO

        api.get('/curso', async (req, resp) => {
            let registros = await listarCursos();
            resp.send(registros);
          })
          
          api.post('/curso', async (req, resp) => {
            let novoCurso = req.body;
            
            let id = await inserirCurso(novoCurso);
            
            resp.send({
              novoId: id
            })
          })

          //2)TABELA = ALUNO
        
            api.get('/aluno', async (req, resp) => {

              let registros = await listarAluno();
              resp.send(registros);


            })

            api.post ('/aluno' , async (req, resp) => {

              let novoAluno = req.body;

              let id = await inserirAluno (novoAluno);

              resp.send({
                novoId: id
              })


            })

            //3) TABELA = CLIENTE

            api.get ('/cliente', async (req, resp) => {

            let registros= await listarClientes();
            resp.send (registros);

            })

            api.post('/cliente' , async (req, resp ) => {

              let novoCliente = req.body;

              let id = await inserirClientes (novoCliente);

              resp.send({

                novoId: id
              })

            })


            //4) TABELA = PRODUTOS

            api.get('/produto' , async (req, resp ) => {

              let registros = await listarProdutos ();
              resp.send (registros);

            })

            api.post ('/produto' ,  async (req, resp) => {

              let novoProduto = req.body;

              let id = await inserirProdutos(novoProduto);

              resp.send({
                novoId: id
              })

            })


            //5) TABELA = VENDAS 

            api.get ("/venda" , async (req, resp) => {

              let registro = await listarVendas();
              resp.send (registro);

            })


            api.post ('/venda', async (req,resp) => {

              let novoVenda = req.body;

              let id = await inserirVendas(novoVenda);
              resp.send ({
                novoId: id
              })



            })

            //6) TABELA = TENIS 

            api.get ('/tenis2' , async (req, resp) => {

              let registros= await listarTenis();
              resp.send (registros);

            })

            api.post ('/tenis2' , async (req, resp ) => {

              let novoTenis = req.body;

              let id = await inserirTenis(novoTenis);
              resp.send ({
                novoId: id
              })

            })

            //7) TABELA = TIMES DE FUTEBOL

            api.get ('/times' , async (req, resp ) => {

              let registro = await listarTime();
              resp.send (registro);

            })

            api.post('/times' , async (req, resp) => {

              let novoTime =  req.body;

              let id = await inserirTime(novoTime);
              resp.send({
                novoId: id
              })

            })

            //8) TABELA = MOTOS

            api.get ('/motos' , async (req, resp ) => {

              let registros = await listarMotos();
              resp.send (registros);


            })

            api.post('/motos' ,  async (req, resp) => {

              let novoMoto = req.body;

              let id = await inserirMotos (novoMoto);
              resp.send({
                  novoId: id
                })

            })

            //9) TABELA = LIVROS

            api.get('/livros' , async (req, resp ) => {

              let registros = await listarLivros();
              resp.send (registros);

            })

            api.post('/livros' , async (req, resp) => {

              let novoLivro = req.body;

              let id = await inserirLivros(novoLivro);

              resp.send({
                novoId: id
              })

            })


            //10) TABELA = CARROS

            api.get('/wwwwwwwwwwwwwcarros' , async (req, resp ) => {

              let registros = await listarCarros();
              resp.send (registros);

            })

            api.post('/carros' , async (req, resp) => {

              let novoCarro = req.body;

              let id = await inserirCarros(novoCarro);

              resp.send({
                novoId: id
              })

            })


        api.listen(5010, () => console.log('..: API subiu com sucesso'))
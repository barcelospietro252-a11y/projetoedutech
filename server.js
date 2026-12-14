// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexão com o banco de dados
const db = require("./db.js");

// 4 - Importar o session que permite gerenciar sessões de usuario
const session = require("express-session")

// 5 - Importa o bcryptsjs - para criptografar e comparar senhas
const bcrypt = require("bcryptjs")

// 6 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 7 - Cria uma lista instancias de conexoes com FRONT-END
const listOrigins = [
   "http://localhost:5500", // ambiente local Live Server
   "http://127.0.0.1:5500", // ambiente local Live Server
   "http://localhost:5501", // ambiente local Live Server
   "https://barcelospietro252-a11y.github.io" // dominio so frontend em produção
]

// 7 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors({
     origin:listOrigins, 
          // só aceita requisições dessas origens
      credentials: true,
         // permite o envio de cookies entre dominios
      methods: ['GET','POST','PUT','DELETE','OPTIONS'],
         // metodos HTTP permitidos no site
      allowedheaders: ["Content-type","Authorization"]
         // Cabeçalhos aceitos
}));

// 8 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 8 - Configuração de Sessão (do navegador)
const sessionConfig = {
   secret: process.env.SESSION_SECRET,
   resave: false, // não salva as sessões se não houver mudanças
   name: "edutech.sid", // nome personalizado do cookie da sessão
   saveUnitialized: false, // não cria sessão para usuarios não logados
   cookie: {
       httpOnly: true, // bloqueia o acesso via JavaScript
       maxAge: 1000 * 60 * 60 // sessão expira em 1 hora (em mil)
   }
}

// 8 - Configura a sessão do servidor
app.use(session(sessionConfig))


// 9 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
app.post("/contato",(req,res) => {
    // 10 - req-body contém os 
    // dados enviados pelo form (nome,email,mensagem)
    console.log(req.body);   
        // Mostra os dados no terminal pra você ver
    
    // 11 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
    }); 


       // 2 - Define a rota POST "/cadastro"
       // aponta para cadastro.html
    app.post("/cadastro", async (req,res) =>{
       try{
          //const nome = req.body.nome
          //const email = req.body.email
          //const senha = req.body.senha

          const {nome,email,senha} = req.body // forma destruturada JS

          if(!nome || !email || !senha){
        return res.status(400).json({erro:"preencha todos os campos"})
          }

          //Crio um array[rows] e guardo dentro o resultado do select
          const [rows]= await db.execute("SELECT id FROM tb_usuarios WHERE email=?", [email])
          // busca se o e-mail existe no banco e retorna o id
          if(rows.lenght>0){
             return res.status(409).json({erro:"E-mail ja cadastrado"})
          }

          //Criptografia a senha e guarda dentro da variável
          const senhaHash = await bcrypt.hash(senha,10);
             // gera o hash da senha com custo 10(mais seguro)
          
          await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES (?,?,?)"[nome,email,senhaHash])
             // substitui os ? pelos valores reais vindo do form

          res.status(201).json({mensagem: "Cadastro realizado com sucesso"})
            // retorna 201(criado com sucesso)

       } catch(erro){
            //Retorna 500 se o servidor não conseguir cadastrar
            console.error(erro); // aparece no terminal pro dev
            res.status(500).json({erro: "Erro ao cadastrar usuario!"})
       }

    })

   // 3 - Define a rota POST "/Login"
   // aponta para login.html
    app.post("/login", async (req,res)  =>{
        try{
            const email = req.body.email
            const senha = req.body.senha

            if(!email || !senha){
               return res.status(400)
               .json({mensagem: "Preencha todos os campos"})
            }

            // Cria um array[rows] e
            // guardo dentro o resultado do select
            const [rows] =
            await db.execute("SELECT id,nome,email,senha FROM tb_usuario WHERE email=?,"[email])
            // Busca se o email existe no banco e retorna o ID

            if(rows.lenght == 0){
               // retorna 401 se nao achar o usuario com esse email
               return res.status(401).json({erro:"usuario nao encontrado"});

            }

            const usuario = rows[0]
              // pega primeiro(e unico) resultado da consulta SQL

              // descriptografar a senha e guarda dentro de uma variavel
               const senhaCorreta = await bcryppt.compare(senha,usuario.senha)
               // compara a senha digitada no form com a senha hash salva no banco

            if(!senhaCorreta){
               // senha hash for diferente da senha digitada = false
               return res.status(401).json({erro:"senha invalida"});

            }

            req.session.usuario = {
               // cria a sessao do servidor
               // com os dados do usuario
               id : usuario.id, // id interno do usuario
               nome : usuario.nome, // nome para exibir na interface 7-7
               email : usuario.email // email para referencia futura

            }

           res.status(200).json({mensagem: "Login realizado com sucesso!"})
           // status 200 -> sucesso!
        } catch(erro){
            console.error(erro); // aparece no terminal
            res.status(500).json({erro: "Erro ao fazer login"})
        }

    })

    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });
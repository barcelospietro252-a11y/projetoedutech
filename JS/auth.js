const formcadastro = document.getElementById("formcadastro")
const mensagem = document.getElementById("mensagemCadastro")

// CRIA UMA VARIAVEL PARA RECEBER A URL DA REQUISICAO API
const API_URL = "http://localhost:3000"
//use localhost para desenvolvimento local
// use o link do render para produção / quando publicar o site

if(formcadastro){
    formcadastro.addEventListener("submit" , async function(evento){
        evento.preventDefault() //evita que o for atualize a pagina

        const nome = document.getElementById("nomecadastro");
        const email = document.getElementById("emailCadastro");
        const senha = document.getElementById("senhaCadastro");
        const confirmarsenha = document.getElementById("confirmarSenhaCadastro")

        // acessar o paragrafo e limpa ele
        mensagemcadastro.textContent = ""

        // validacao - campo vazio > interrompe
        if(nome || !email || !senha || !confirmarsenha){
            mensagem.textContent = "Preencha todos os campos!"
            return
        }
        // VALIDACAO - Senhas diferentes > interrompe
        if(senha !== confirmarsenha){
            mensagem.textContent = "As senhas não são iguais"
            return
        }

    try{
       //Enviar os dados para o servidor
       const reposta = await fetch(`${API_URL}/cadastro`, {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({nome,email,senha})
       });

       //Le a resposta como objeto JS
       const dados = resposta.json();

       //Exibe mensagem de sucesso JS
       mensagem.textContent = dados.mensagem || dados.erro

       //200 - 299 = sucesso > limpa o form
       if(resposta.ok){
        formcadastro.resert()
       }
    } catch(erro){
        mensagem.textContent = erro  
  }
   }) 
}

const formLogin = document.getElementById("formLogin")

if(formLogin){
    //Escuta o envio do form
    formLogin.addEventListener("submit", function(event){
        event.preventDefault(); // Cancela o recarregamento

        //Le o que o usuario digitou
         const email = document.getElementById("emailLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("mensagemLogin");

        if(email || !senha){
           mensagem.textContent = "Preencha e-mail e senha"
        return 
        }

        try{
            //Envia os dados para o servidor via POST
            const resposta = await fetch(`${API_URL/login}`,{
              method: POST,
              headers: {"Content-Type","application/json"},
              credentials: "include",
              // Necessário para os cookies da sessão funcionarem
              body: JSON.stringify({email,senha})
            });

            //le a resposta do servidor como objeto JS
            const dados = await resposta.json();

            //Exibe a mensagem de sucesso ou erro retomada pelo API
            mensagem.textContent = dados.mensagem || dados.erro

            //Login OK -> redireciona para pagina de cursos
             if(resposta.ok){
                 window.location.href = "../PAGES/cursos.html";
             }
        } catch(erro){
            console.log(erro);
            mensagem.textContent="Erro ao conectar com o servidor!"
               //aparece no paragrafo para o usuario
        }
    })
}
            
 
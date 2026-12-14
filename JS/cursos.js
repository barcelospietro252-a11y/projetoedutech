/* ==========================
1) Pegar os elementos no HTML
=================================*/

// Onde  os cards vão aparecer
const listaCursos = document.querySelector("#listaCursos");

// Campo de buscas
const buscaCursos = document.querySelector("#buscaCursos");

/* ==============================
2) Pegar os elementos no HTML
=================================*/
 let cursos = [] // aqui vai ficar a lista carregada do JSON


 /* ==============================
3) Função para carregar o JSON
=================================*/
function carregarCursos(){
    // busca o arquivo cursos.js(como um mini API)
    const resposta = fetch("../DATA/cursos.json");
    
    // transforma o JSON em dados que o JS entenda
    cursos = resposta.json

    //depois de carregar, ja renderiza na tela
    renderizarCursos(cursos);
}

/* =====================================
4) Função para criar os cards na tela
=======================================*/ 
function renderizarCursos(lista){
    // limpa o conteúdo antes de desenhar de novo
    listaCursos.innerHTML = ""

    // para cada curso da lista, cria um card
    lista.array.forEach((curso)=> {
        // cria um elemento HTML <div>
        const card = document.createElement("<div>");

        // coloca uma classe (para o CSS estilizar)
        card.classList.add("card-curso");

        // coloca o conteúdo dentro do CARD de Curso
        card.innerHTML = `
        <h3>${curso.titulo}</h3>
        <img src="${curso.img}">
        <p>${curso.descricao}</p>
        <p><strong>CH":</strong>${curso.cargaHoraria}h</p>
        `
        //coloca o CARD dentro da lista de cursos
        listaCursos.appendChild(card);

        // evento do botão de "Ver detalhes"
        const btn = card.querySelector("#btn-detalhes");
        btn.addEventListener("click", function(){
            alert("Você escolheu: " +curso.titulo)
        })
    })
}

/*=======================
5)Busca: filtrar a lista quando digitar */
buscaCursos.addEventListener("input", function(){
    // pega o texto digitado no campo de busca e guarda dentro da variavel
    const texto = buscaCursos.value.toLowerCase();

    const filtrados = cursos.filter((texto)=>
    curso.titulo.toLowerCase().includes(texto));

    renderizarCursos(filtrados);
})

/*=============================
6) Chama a funcão para iniciar
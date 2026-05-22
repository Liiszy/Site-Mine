
const botoes = document.querySelectorAll(".categorias a");
    
    botoes.forEach(botao => {
        const categoriaDoBotao = botao.getAttribute("href").slice(1);

        if (categoriaDoBotao === tipo) {
            document.querySelector(".categorias .ativo")?.classList.remove("ativo");
            botao.classList.add("ativo");
        }
    });


window.addEventListener("hashchange", atualizarPagina);

atualizarPagina();
const produtos = [
    
    {
        nome: "VIP REI",
        preco: "R$ 29,90",
        imagem: "assents/img/vip.png",
        categoria: "vip",
        link: "https://sualoja.centralcart.com.br/checkout/add/1"
    },
    {
        nome: "VIP MVP+",
        preco: "R$ 49,90",
        imagem: "assents/img/vip.png",
        categoria: "vip",
        link: "https://sualoja.centralcart.com.br/checkout/add/2"
    },

    {
        nome: "1000 COINS",
        preco: "R$ 9,90",
        imagem: "assents/img/coins.png",
        categoria: "coins",
        link: "https://sualoja.centralcart.com.br/checkout/add/3"
    },
    {
        nome: "5000 COINS",
        preco: "R$ 39,90",
        imagem: "assents/img/coins.png",
        categoria: "coins",
        link: "https://sualoja.centralcart.com.br/checkout/add/4"
    },
    {
        nome: "10000 COINS",
        preco: "R$ 69,90",
        imagem: "assents/img/coins.png",
        categoria: "coins",
        link: "https://sualoja.centralcart.com.br/checkout/add/5"
    },

    {
        nome: "KIT PVP",
        preco: "R$ 14,90",
        imagem: "assents/img/kit.png",
        categoria: "kits",
        link: "https://sualoja.centralcart.com.br/checkout/add/6"
    },
    {
        nome: "KIT ARENA MASTER",
        preco: "R$ 22,90",
        imagem: "assents/img/kit.png",
        categoria: "kits",
        link: "https://sualoja.centralcart.com.br/checkout/add/7"
    },

    {
        nome: "CHAVE LENDÁRIA",
        preco: "R$ 5,90",
        imagem: "assents/img/key.png",
        categoria: "keys",
        link: "https://sualoja.centralcart.com.br/checkout/add/8"
    },
    {
        nome: "CHAVE MYSTICAL",
        preco: "R$ 7,50",
        imagem: "assents/img/key.png",
        categoria: "keys",
        link: "https://sualoja.centralcart.com.br/checkout/add/9"
    },
    {
        nome: "COMBO 5X CHAVES",
        preco: "R$ 20,00",
        imagem: "assents/img/key.png",
        categoria: "keys",
        link: "https://sualoja.centralcart.com.br/checkout/add/10"
    }
];

const container = document.getElementById("produtos");

function mostrarProdutos(categoria) {
    container.innerHTML = "";

    const categoriaLimpa = categoria ? categoria.replace("#", "") : "todos";

    const filtrados = (categoriaLimpa === "todos" || categoriaLimpa === "category")
        ? produtos
        : produtos.filter(produto => produto.categoria === categoriaLimpa);

    if (filtrados.length === 0) {
        container.innerHTML = "<p style='text-align:center; width:100%; color:#9e9e9e;'>Nenhum produto cadastrado nesta categoria.</p>";
        return;
    }

    filtrados.forEach(produto => {
        container.innerHTML += `
            <div class="card">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h2>${produto.nome}</h2>
                <p>${produto.preco}</p>
                <a href="${produto.link}" class="btn-doar" target="_blank">
                    Doar
                </a>
            </div>
        `;
    });
}

const urlParams = new URLSearchParams(window.location.search);
let categoriaInicial = urlParams.get('categoria') || window.location.pathname.split("/").pop();

if (categoriaInicial) {
    categoriaInicial = categoriaInicial.replace("#", "");
}

if (!categoriaInicial || categoriaInicial.includes(".html")) {
    categoriaInicial = "todos";
}

mostrarProdutos(categoriaInicial);

const botoes = document.querySelectorAll(".categorias a");

botoes.forEach(botao => {
    const categoriaDoBotao = botao.dataset.categoria;

    if (categoriaInicial === categoriaDoBotao || (categoriaInicial === "category" && categoriaDoBotao === "todos")) {
        document.querySelector(".categorias .ativo")?.classList.remove("ativo");
        botao.classList.add("ativo");
    }


    botao.addEventListener("click", (e) => {
        if (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") {
            e.preventDefault();
            
            const novaUrl = categoriaDoBotao === "todos" ? "catalago.html" : `?categoria=${categoriaDoBotao}`;
            window.history.pushState({}, '', novaUrl);
            
            mostrarProdutos(categoriaDoBotao);
            
            document.querySelector(".categorias .ativo")?.classList.remove("ativo");
            botao.classList.add("ativo");
        }
    });
});
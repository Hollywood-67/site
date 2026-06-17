document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. SISTEMA DE BUSCA POR ANCORAGEM
    // ==========================================================================
    const formPesquisa = document.getElementById("formPesquisa");
    const campoPesquisa = document.getElementById("pesquisa");

    if (formPesquisa) {
        formPesquisa.addEventListener("submit", (event) => {
            event.preventDefault();
            const termoBusca = campoPesquisa.value.trim().toLowerCase();
            if (termoBusca === "") return;

            const produtos = document.querySelectorAll(".produto-card");
            let produtoEncontrado = null;

            produtos.forEach(produto => {
                const nomeProduto = produto.querySelector("h3").innerText.toLowerCase();
                if (nomeProduto.includes(termoBusca)) {
                    produtoEncontrado = produto;
                }
            });

            if (produtoEncontrado) {
                produtoEncontrado.scrollIntoView({ behavior: "smooth", block: "center" });
                produtoEncontrado.style.outline = "2px solid var(--cor-secundaria)";
                produtoEncontrado.style.transform = "scale(1.03)";
                setTimeout(() => {
                    produtoEncontrado.style.outline = "none";
                    produtoEncontrado.style.transform = "none";
                }, 2000);
            } else {
                mostrarNotificacao("Produto não encontrado!", "erro");
            }
        });
    }

    // ==========================================================================
    // 2. LOGICA DO CARRINHO (PERSISTÊNCIA DE DADOS)
    // ==========================================================================
    const iconeCarrinho = document.getElementById("cart-icon");
    let carrinho = JSON.parse(localStorage.getItem("itensCarrinho")) || [];
    
    function atualizarIconeCarrinho() {
        if (iconeCarrinho) {
            const totalItens = carrinho.reduce((acumulador, item) => acumulador + item.quantidade, 0);
            if (totalItens > 0) {
                iconeCarrinho.innerHTML = `🛒 (${totalItens})`;
                iconeCarrinho.style.color = "var(--cor-secundaria)";
            } else {
                iconeCarrinho.innerHTML = "🛒";
                iconeCarrinho.style.color = "inherit";
            }
        }
    }

    // Função universal para adicionar ao carrinho
    function adicionarAoCarrinho(cardProduto) {
        if (!cardProduto) return;

        const nome = cardProduto.querySelector("h3").innerText;
        const precoTexto = cardProduto.querySelector(".preco").innerText;
        const img = cardProduto.querySelector("img").src;

        // Trata o preço para formato numérico (ex: "R$ 189,00" vira 189.00)
        const precoNumerico = parseFloat(precoTexto.replace("R$", "").replace(".", "").replace(",", ".").trim());

        const produtoSelecionado = {
            nome: nome,
            precoFormatado: precoTexto,
            preco: precoNumerico,
            imagem: img,
            quantidade: 1
        };

        // Verifica se já existe no carrinho para apenas somar a quantidade
        const itemExistente = carrinho.find(item => item.nome === produtoSelecionado.nome);

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push(produtoSelecionado);
        }

        // Salva a lista no navegador
        localStorage.setItem("itensCarrinho", JSON.stringify(carrinho));
        
        atualizarIconeCarrinho();
        mostrarNotificacao(`✨ "${nome}" foi adicionado ao carrinho!`);
    }

   // Procure por este bloco no seu js.js e substitua por este:
const botoesAcao = document.querySelectorAll(".btn-cart, .btn-buy");
botoesAcao.forEach(botao => {
    botao.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        
        const cardProduto = event.target.closest(".produto-card");
        adicionarAoCarrinho(cardProduto);

        // Se o botão clicado for o de "Comprar", leva o usuário direto para o carrinho
        if (event.target.classList.contains("btn-buy")) {
            window.location.href = "./carrinho.html";
        }
    });
});
        });
    

    // Se o usuário clicar em qualquer lugar do Card do Produto (imagem, título), também adiciona
    const cardsProdutos = document.querySelectorAll(".produto-card");
    cardsProdutos.forEach(card => {
        card.style.cursor = "pointer"; // Deixa a mãozinha do mouse indicando que é clicável
        card.addEventListener("click", () => {
            adicionarAoCarrinho(card);
        });
    });

    atualizarIconeCarrinho();

    // Notificação Toast
    function mostrarNotificacao(mensagem, tipo = "sucesso") {
        const antigaNotificacao = document.querySelector(".toast-notificacao");
        if (antigaNotificacao) antigaNotificacao.remove();

        const toast = document.createElement("div");
        toast.className = `toast-notificacao ${tipo}`;
        toast.innerText = message = mensagem;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px) translateX(-50%)";
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

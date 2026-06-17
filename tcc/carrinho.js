// ===========================
// CARRINHO ÚNICA SEMIJOIAS
// ===========================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const listaCarrinho = document.getElementById("listaCarrinho");
const quantidadeItens = document.getElementById("quantidadeItens");
const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");
const finalizarCompra = document.getElementById("finalizarCompra");

// ===========================
// Atualizar Carrinho
// ===========================

function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <div class="vazio">
                <h3>Seu carrinho está vazio</h3>

                <p>Adicione alguns produtos para continuar.</p>

                <a href="index.html">Ir às compras</a>
            </div>
        `;

        quantidadeItens.textContent = "0 produtos";
        subtotal.textContent = "R$ 0,00";
        total.textContent = "R$ 0,00";

        return;
    }

    let valorTotal = 0;

    carrinho.forEach((produto, indice) => {

        let preco = Number(
            produto.preco
                .replace("R$", "")
                .replace(".", "")
                .replace(",", ".")
        );

        valorTotal += preco;

        listaCarrinho.innerHTML += `
            <div class="produto-carrinho">

                <div class="produto-info">

                    <img src="${produto.imagem || "https://via.placeholder.com/100"}">

                    <div>

                        <h3>${produto.nome}</h3>

                        <p>${produto.preco}</p>

                    </div>

                </div>

                <button class="remover" onclick="removerProduto(${indice})">

                    Remover

                </button>

            </div>
        `;

    });

    quantidadeItens.textContent =
        carrinho.length +
        (carrinho.length == 1 ? " produto" : " produtos");

    subtotal.textContent =
        "R$ " +
        valorTotal.toLocaleString("pt-BR", {
            minimumFractionDigits: 2
        });

    total.textContent =
        "R$ " +
        valorTotal.toLocaleString("pt-BR", {
            minimumFractionDigits: 2
        });

}

// ===========================
// Remover Produto
// ===========================

function removerProduto(indice){

    carrinho.splice(indice,1);

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarCarrinho();

}

// ===========================
// Finalizar Compra
// ===========================

finalizarCompra.addEventListener("click",function(){

    if(carrinho.length==0){

        alert("Seu carrinho está vazio.");

        return;

    }

    alert("Compra realizada com sucesso! Obrigado pela preferência. 💎");

    carrinho=[];

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarCarrinho();

});

// ===========================
// Iniciar
// ===========================

atualizarCarrinho();
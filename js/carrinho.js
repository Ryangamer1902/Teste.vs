// JavaScript para o carrinho
document.addEventListener('DOMContentLoaded', function() {
    const itensContainer = document.getElementById('carrinhoItens');
    const totalEl = document.getElementById('total');
    const finalizarBtn = document.getElementById('finalizarCompra');
    const limparBtn = document.getElementById('limparCarrinho');

    function carregarCarrinho() {
        const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        itensContainer.innerHTML = '';
        let total = 0;
        carrinho.forEach((item, index) => {
            total += item.preco;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'card mb-3';
            itemDiv.innerHTML = `
                <div class="card-body d-flex justify-content-between align-items-center">
                    <div>
                        <h5>${item.titulo}</h5>
                        <p>R$ ${item.preco.toLocaleString('pt-BR')}</p>
                    </div>
                    <button class="btn btn-danger" onclick="removerDoCarrinho(${index})">Remover</button>
                </div>
            `;
            itensContainer.appendChild(itemDiv);
        });
        totalEl.textContent = `Total: R$ ${total.toLocaleString('pt-BR')}`;
    }

    window.removerDoCarrinho = function(index) {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        carrinho.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        carregarCarrinho();
    };

    finalizarBtn.addEventListener('click', function() {
        alert('Compra finalizada! Entraremos em contato em breve.');
        localStorage.removeItem('carrinho');
        carregarCarrinho();
    });

    limparBtn.addEventListener('click', function() {
        localStorage.removeItem('carrinho');
        carregarCarrinho();
    });

    carregarCarrinho();
});
let vendas = [];
let id = 1;

function cadastrarVenda() {
    const vendedor = document.getElementById("vendedor").value.trim();
    const valor = parseFloat(document.getElementById("valor").value);

    // Validação
    if (!vendedor || isNaN(valor)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const desconto = valor * 0.10;
    const total = valor - desconto;
    const data = new Date().toLocaleString();

    const venda = {
        id: id++,
        vendedor,
        valor,
        desconto,
        total,
        data
    };

    vendas.push(venda);

    limparCampos();
    atualizarTabela();
}

function atualizarTabela() {
    const tabela = document.getElementById("tabela");
    tabela.innerHTML = "";

    vendas.forEach((venda, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${venda.id}</td>
                <td>${venda.vendedor}</td>
                <td>${formatarMoeda(venda.valor)}</td>
                <td>${formatarMoeda(venda.desconto)}</td>
                <td>${formatarMoeda(venda.total)}</td>
                <td>${venda.data}</td>
                <td>
                    <button class="btn-remover" onclick="removerItem(${index})">
                        ❌ Remover
                    </button>
                </td>
            </tr>
        `;
    });
}

// Função nova para deixar o dinheiro bonito
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function removerItem(index) {
    vendas.splice(index, 1);
    atualizarTabela();
}

function removerUltimo() {
    if (vendas.length === 0) {
        alert("Lista vazia!");
        return;
    }

    vendas.pop();
    atualizarTabela();
}

function limparTudo() {
    if (vendas.length === 0) {
        alert("Não tem nada para limpar!");
        return;
    }

    vendas = [];
    atualizarTabela();
}

function limparCampos() {
    document.getElementById("vendedor").value = "";
    document.getElementById("valor").value = "";
}
// ==========================================
// CENTRAL DE UTILIDADES - ENTREGA 2 (SCRIPT.JS)
// ==========================================

function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

function executarCalculadoraDescontos() {
    const preco = Number(prompt("Digite o preço original do produto (R$):"));
    if (isNaN(preco) || preco <= 0) {
        alert("Preço inválido! Digite um valor maior que zero.");
        return;
    }

    const desconto = Number(prompt("Digite o percentual de desconto (%):"));
    if (isNaN(desconto) || desconto < 0 || desconto > 100) {
        alert("Percentual de desconto inválido! Digite um valor entre 0 e 100.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(preco, desconto);
    const valorEconomizado = preco - precoFinal;

    alert(
        `=== CALCULADORA DE DESCONTOS ===\n` +
        `Preço original: R$ ${preco.toFixed(2)}\n` +
        `Desconto (${desconto.toFixed(2)}%): R$ ${valorEconomizado.toFixed(2)}\n` +
        `Preço final: R$ ${precoFinal.toFixed(2)}`
    );
}

function calcularValorParcela(valorTotal, qtdParcelas) {
    return valorTotal / qtdParcelas;
}

function executarCalculadoraParcelas() {
    const valorTotal = Number(prompt("Digite o valor total da compra (R$):"));
    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Valor total inválido! Digite um valor maior que zero.");
        return;
    }

    const parcelas = Number(prompt("Digite a quantidade de parcelas:"));
    if (isNaN(parcelas) || parcelas <= 0 || !Number.isInteger(parcelas)) {
        alert("Quantidade de parcelas inválida! Digite um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, parcelas);

    alert(
        `=== CALCULADORA DE PARCELAS (SEM JUROS) ===\n` +
        `Valor total: R$ ${valorTotal.toFixed(2)}\n` +
        `Quantidade de parcelas: ${parcelas}\n` +
        `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
    );
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensalPerc, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensalPerc / 100;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + saldo * taxaDecimal + aporteMensal;
    }

    const totalInvestido = valorInicial + aporteMensal * meses;
    const rendimentoObtido = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimentoObtido: rendimentoObtido
    };
}

function executarSimuladorInvestimentos() {
    const inicial = Number(prompt("Digite o investimento inicial (R$):"));
    if (isNaN(inicial) || inicial < 0) {
        alert("Valor inicial inválido!");
        return;
    }

    const aporte = Number(prompt("Digite o valor do aporte mensal (R$):"));
    if (isNaN(aporte) || aporte < 0) {
        alert("Aporte mensal inválido!");
        return;
    }

    const taxa = Number(prompt("Digite a taxa de rendimento mensal (%):"));
    if (isNaN(taxa)) {
        alert("Taxa de rendimento inválida!");
        return;
    }

    const meses = Number(prompt("Digite o período do investimento em meses:"));
    if (isNaN(meses) || meses <= 0 || !Number.isInteger(meses)) {
        alert("Período inválido! Digite um número inteiro maior que zero.");
        return;
    }

    const resultado = simularInvestimento(inicial, aporte, taxa, meses);

    alert(
        `=== SIMULADOR DE INVESTIMENTOS ===\n` +
        `Saldo final: R$ ${resultado.saldoFinal.toFixed(2)}\n` +
        `Total investido: R$ ${resultado.totalInvestido.toFixed(2)}\n` +
        `Rendimento obtido: R$ ${resultado.rendimentoObtido.toFixed(2)}`
    );
}

function cadastrarDespesas() {
    const despesas = [];

    while (true) {
        let descricao = prompt(
            "Digite a descrição da despesa (ou digite 'sair' / '0' para encerrar):"
        );

        if (descricao === null) {
            break;
        }

        descricao = descricao.trim();

        if (descricao === "" || descricao === "0" || descricao.toLowerCase() === "sair") {
            break;
        }

        let valor = Number(prompt(`Digite o valor de "${descricao}" (R$):`));
        while (isNaN(valor) || valor <= 0) {
            alert("Valor inválido! Digite um número maior que zero.");
            valor = Number(prompt(`Digite o valor de "${descricao}" (R$):`));
        }

        despesas.push({
            descricao: descricao,
            valor: valor
        });
    }

    return despesas;
}

function somarDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total += despesas[i].valor;
    }

    return total;
}

function montarDetalhamentoDespesas(despesas) {
    let detalhes = "";

    for (let i = 0; i < despesas.length; i++) {
        detalhes += `- ${despesas[i].descricao}: R$ ${despesas[i].valor.toFixed(2)}\n`;
    }

    return detalhes;
}

function executarDivisorDespesas() {
    const despesas = cadastrarDespesas();

    if (despesas.length === 0) {
        alert("Nenhuma despesa cadastrada.");
        return;
    }

    let pessoas = Number(prompt("Digite a quantidade de pessoas para dividir a conta:"));
    while (isNaN(pessoas) || pessoas <= 0 || !Number.isInteger(pessoas)) {
        alert("Quantidade de pessoas inválida! Digite um número inteiro maior que zero.");
        pessoas = Number(prompt("Digite a quantidade de pessoas para dividir a conta:"));
    }

    const totalDespesas = somarDespesas(despesas);
    const valorPorPessoa = totalDespesas / pessoas;
    const detalhamento = montarDetalhamentoDespesas(despesas);

    alert(
        `=== DIVISOR DE DESPESAS ===\n\n` +
        `Detalhamento:\n${detalhamento}\n` +
        `Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
        `Quantidade de pessoas: ${pessoas}\n` +
        `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
    );
}

function iniciarCentralUtilidades() {
    const opcao = prompt(
        "Escolha uma ferramenta:\n" +
        "1 - Calculadora de Descontos\n" +
        "2 - Calculadora de Parcelas\n" +
        "3 - Simulador de Investimentos\n" +
        "4 - Divisor de Despesas"
    );

    switch (opcao) {
        case "1":
            executarCalculadoraDescontos();
            break;
        case "2":
            executarCalculadoraParcelas();
            break;
        case "3":
            executarSimuladorInvestimentos();
            break;
        case "4":
            executarDivisorDespesas();
            break;
        default:
            alert("Opção inválida! Escolha um número de 1 a 4.");
    }
}

iniciarCentralUtilidades();
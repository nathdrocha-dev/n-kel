let cashIn = [];
let cashOut = [];

document.getElementById("button-logout").addEventListener("click", logout);
document.getElementById("transactions-button").addEventListener("click", function(){
    window.location.href = "transacoes.html"
})
setupTransactionForm(function(){
    getCashin();
    getCashout();
    getTotal();
});

checklogged();
getCashin();
getCashout();
getTotal();

function getCashin(){
    const transactions = data.transactions;
    // CORRIGIDO: Uso do operador de comparação ===
    const cashIn = transactions.filter((item) => item.type === "1");
    
    let cashInhtml = "";
    let limit = cashIn.length > 5 ? 5 : cashIn.length;
        
    for (let index = 0; index < limit; index++) {
        // CORRIGIDO: Interpolação com ${...}
        cashInhtml += `
            <div class="row mb-4">
                <div class="col-12">
                    <h3 class="fs-2"> ${cashIn[index].value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} </h3>
                    <div class="container p-0">
                        <div class="row">
                            <div class="col-12 col-md-8">
                                <p> ${cashIn[index].description} </p>
                            </div>
                            <div class="col-12 col-md-4 d-flex justify-content-md-end">
                                ${cashIn[index].date}
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    }
    // CORRIGIDO: ID correto e variável correspondente
    document.getElementById("cash-in-list").innerHTML = cashInhtml;
}

function getCashout(){
    const transactions = data.transactions;
    // CORRIGIDO: Uso do operador de comparação ===
    const cashOut = transactions.filter((item) => item.type === "2");
    
    let cashOuthtml = "";
    let limit = cashOut.length > 5 ? 5 : cashOut.length;
        
    for (let index = 0; index < limit; index++) {
        // CORRIGIDO: Interpolação com ${...}
        cashOuthtml += `
            <div class="row mb-4">
                <div class="col-12">
                    <h3 class="fs-2"> ${cashOut[index].value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} </h3>
                    <div class="container p-0">
                        <div class="row">
                            <div class="col-12 col-md-8">
                                <p> ${cashOut[index].description} </p>
                            </div>
                            <div class="col-12 col-md-4 d-flex justify-content-md-end">
                                ${cashOut[index].date}
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    }
    // CORRIGIDO: ID correto e variável correspondente
    document.getElementById("cash-out-list").innerHTML = cashOuthtml;
}

function getTotal(){
    const transactions = data.transactions
    let total = 0
    transactions.forEach((item) => {if(item.type === "1"){
        total += item.value
    } else {
        total -= item.value
    }});
    document.getElementById("total").innerHTML = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
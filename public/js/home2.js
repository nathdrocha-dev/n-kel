const mymodal = new bootstrap.Modal(document.getElementById("transações-modal"));
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
let cashIn = [];
let cashOut = [];
let data = {
    transactions: []
};

document.getElementById("button-logout").addEventListener("click", logout);
document.getElementById("transactions-button").addEventListener("click", function(){
    window.location.href = "transações.html"
})
document.getElementById("transações-form").addEventListener("submit", function(e){
    e.preventDefault();
    const value = parseFloat(document.getElementById("value-input").value);
    const description = document.getElementById("descrição-input").value;
    const date = document.getElementById("data-input").value;
    
    // CORRIGIDO: Seletor de atributo corrigido
    const type = document.querySelector('input[name="type-input"]:checked').value;
    
    data.transactions.unshift({
        value: value, type: type, description: description, date: date
    });
    
    saveData(data);
    e.target.reset();
    mymodal.hide();
    getCashin();
    getCashout();
    alert("Lançamento adicionado com sucesso");
});

checklogged();
getCashin();
getCashout();
getTotal();

function checklogged(){
    if(session){
        sessionStorage.setItem("logged", session);
        logged = session;
    }
    if(!logged){
        window.location.href = "index.html";
        return;
    }
    const dataUser = localStorage.getItem(logged);
    if(dataUser){
        data = JSON.parse(dataUser);
    }
}

function logout(){
    sessionStorage.removeItem("logged");
    localStorage.removeItem("session");
    window.location.href = "index.html";
}

function getCashin(){
    const transactions = data.transactions;
    // CORRIGIDO: Uso do operador de comparação ===
    const cashIn = transactions.filter((item) => item.type === "1");
    
    if(cashIn.length){
        let cashInhtml = "";
        let limit = cashIn.length > 5 ? 5 : cashIn.length;
        
        for (let index = 0; index < limit; index++) {
            // CORRIGIDO: Interpolação com ${...}
            cashInhtml += `
            <div class="row mb-4">
                <div class="col-12">
                    <h3 class="fs-2"> R$ ${cashIn[index].value.toFixed(2)} </h3>
                    <div class="container p-0">
                        <div class="row">
                            <div class="col-12 col-md-8">
                                <p> ${cashIn[index].description} </p>
                            </div>
                            <div class="col-12 col-md-8 d-flex justify-content-end">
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
}

function getCashout(){
    const transactions = data.transactions;
    // CORRIGIDO: Uso do operador de comparação ===
    const cashOut = transactions.filter((item) => item.type === "2");
    
    if(cashOut.length){
        let cashOuthtml = "";
        let limit = cashOut.length > 5 ? 5 : cashOut.length;
        
        for (let index = 0; index < limit; index++) {
            // CORRIGIDO: Interpolação com ${...}
            cashOuthtml += `
            <div class="row mb-4">
                <div class="col-12">
                    <h3 class="fs-2"> R$ ${cashOut[index].value.toFixed(2)} </h3>
                    <div class="container p-0">
                        <div class="row">
                            <div class="col-12 col-md-8">
                                <p> ${cashOut[index].description} </p>
                            </div>
                            <div class="col-12 col-md-8 d-flex justify-content-end">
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
}

function saveData(data){
    // CORRIGIDO: Uso da variável logged para salvar os dados
    localStorage.setItem(logged, JSON.stringify(data));
}
function getTotal(){
    const transactions = data.transactions
    let total = 0
    transactions.forEach((item) => {if(item.type === "1"){
        total += item.value
    } else {
        total -= item.value
    }});
    document.getElementById("total").innerHTML = `R$ ${total.toFixed(2)}`;
}
let cashIn = [];
let cashOut = [];

document.getElementById("button-logout").addEventListener("click", logout);

setupTransactionForm(function(){
    getTransactions();
});

checklogged();
getTransactions();

function getTransactions(){
    const transactions = data.transactions;
    let transactionsHtml = ``;
    
    if(transactions.length){
        transactions.forEach((item) => {
            let type = "Entrada";
            if(item.type === "2"){
                type = "Saída";
            }
            
            transactionsHtml += `
                <tr>
                    <th scope="row">${item.date}</th>
                    <td>${item.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                    <td>${type}</td>
                    <td>${item.description}</td>
                </tr>
            `;
        });
    }
    
    document.getElementById("transactions-list").innerHTML = transactionsHtml;
}
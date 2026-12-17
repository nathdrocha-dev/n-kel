let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
let data = {
    transactions: []
};

function checklogged(){
    if(session){
        sessionStorage.setItem("logged", session);
        logged = session;
    }
    if(document.body.id === "login"){
        if(logged){
            saveSession(logged, session);
            window.location.href = "home.html";
        }
        return;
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

function saveData(data){
    localStorage.setItem(logged, JSON.stringify(data));
}

function setupTransactionForm(onAdded){
    const mymodal = new bootstrap.Modal(document.getElementById("transações-modal"));

    document.getElementById("transações-form").addEventListener("submit", function(e){
        e.preventDefault();
        const value = Number(document.getElementById("value-input").value);
        const description = document.getElementById("descrição-input").value.trim();
        const date = document.getElementById("data-input").value;

        if(!Number.isFinite(value) || value <= 0){
            alert("Informe um valor numérico positivo");
            return;
        }
        if(!description){
            alert("Informe uma descrição");
            return;
        }
        if(!date){
            alert("Informe uma data");
            return;
        }

        const type = document.querySelector('input[name="type-input"]:checked').value;

        data.transactions.unshift({
            value: value, type: type, description: description, date: date
        });

        saveData(data);
        e.target.reset();
        mymodal.hide();
        onAdded();
        alert("Lançamento adicionado com sucesso");
    });
}

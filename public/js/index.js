const mymodal = new bootstrap.Modal(document.getElementById("register-modal"));
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
checklogged();
document.getElementById("fazer-login").addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email-login").value;
    const password = document.getElementById("senha-login").value;
    const session = document.getElementById("session-check").checked;
    const account = getAccount(email);
    if(!account){
        alert("Verifique o e-mail e a senha");
        return;
    };
    if(account){
        if(account.senha !== password){
            alert("Senha incorreta");
            return;
        }
        saveSession(email, session);
        window.location.href = "home.html";
    }    
});
document.getElementById("criar-conta").addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email-input").value;
    const password = document.getElementById("senha-input").value;
    if(email.length < 10){
        alert("Preencha o campo com um e-mail válido");
        return;
    };
    if(password.length < 4){
        alert("Preencha a senha com no mínimo 4 dígitos");
        return;
    };
    account({
        login: email,
        senha: password,
        transactions: []
    });
    mymodal.hide();
    alert("Conta criada com sucesso");
});
function checklogged(){
    if(session){
        sessionStorage.setItem("logged", session);
        logged = session;
    };
    if(logged){
        saveSession(logged, session);
        window.location.href = "home.html";
    };
};
function account(data){
    localStorage.setItem(data.login, JSON.stringify(data));
};
function saveSession(data, session){
    if(session){
        localStorage.setItem("session", data);
    }
    sessionStorage.setItem("logged", data);
}
function getAccount(key){
    const account = localStorage.getItem(key);
    if(account){
        return JSON.parse(account);
    }
    return null;
};
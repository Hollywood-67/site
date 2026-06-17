const form = document.getElementById("formCadastro");

const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const senha = document.getElementById("senha").value;

    const confirmar = document.getElementById("confirmar").value;

    if(nome.length < 3){

        mensagem.textContent = "Digite seu nome completo.";

        mensagem.className = "erro";

        return;

    }

    if(!email.includes("@") || !email.includes(".")){

        mensagem.textContent = "Digite um e-mail válido.";

        mensagem.className = "erro";

        return;

    }

    if(senha.length < 6){

        mensagem.textContent = "A senha deve possuir no mínimo 6 caracteres.";

        mensagem.className = "erro";

        return;

    }

    if(senha !== confirmar){

        mensagem.textContent = "As senhas não coincidem.";

        mensagem.className = "erro";

        return;

    }

    const usuario = {

        nome: nome,

        email: email,

        senha: senha

    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    mensagem.textContent = "Cadastro realizado com sucesso!";

    mensagem.className = "sucesso";

    setTimeout(function(){

        window.location.href = "login.html";

    },1500);

});
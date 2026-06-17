const form = document.getElementById("formLogin");

const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const senha = document.getElementById("senha").value.trim();

    if(email === ""){

        mensagem.textContent = "Digite seu e-mail.";

        mensagem.className = "erro";

        return;

    }

    if(senha === ""){

        mensagem.textContent = "Digite sua senha.";

        mensagem.className = "erro";

        return;

    }

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if(usuario == null){

        mensagem.textContent = "Nenhuma conta cadastrada.";

        mensagem.className = "erro";

        return;

    }

    if(email === usuario.email && senha === usuario.senha){

        mensagem.textContent = "Login realizado com sucesso!";

        mensagem.className = "sucesso";

        setTimeout(function(){

            window.location.href = "index.html";

        },1500);

    }else{

        mensagem.textContent = "E-mail ou senha incorretos.";

        mensagem.className = "erro";

    }

});
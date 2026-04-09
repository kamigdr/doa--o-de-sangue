let doadores = [];

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let idade = parseInt(document.getElementById("idade").value);
    let peso = parseFloat(document.getElementById("peso").value);
    let tipo = document.getElementById("tipo").value;
    let telefone = document.getElementById("telefone").value.trim();
    let cidade = document.getElementById("cidade").value.trim();
    let estado = document.getElementById("estado").value.trim();

    let erro = document.getElementById("erro");

   
    if (nome.split(" ").length < 2) {
        erro.innerText = "Digite nome e sobrenome";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        erro.innerText = "Email inválido";
        return;
    }

    if (idade < 17) {
        erro.innerText = "Idade mínima é 18";
        return;
    }

    if (peso < 50) {
        erro.innerText = "Peso mínimo é 50kg";
        return;
    }

    if (tipo === "") {
        erro.innerText = "Selecione o tipo sanguíneo";
        return;
    }

    if (!/^[0-9]+$/.test(telefone)) {
        erro.innerText = "Telefone só pode ter números";
        return;
    }

    if (!nome || !email || !cidade || !estado) {
        erro.innerText = "Preencha todos os campos";
        return;
    }

    erro.innerText = "";

    let doador = {
        nome,
        email,
        idade,
        peso,
        tipoSanguineo: tipo,
        telefone,
        cidade,
        estado
    };

    doadores.push(doador);

    console.log(doadores);

    let lista = document.getElementById("lista");
    let item = document.createElement("li");

    item.innerText = `${nome} (${tipo}) - ${cidade}`;
    lista.appendChild(item);

    document.getElementById("formulario").reset();
});
function responder(){
    alert("Vamos conhecer um pouco sobre você!")

    let nome = prompt("Digite o seu nome: ")
    let cidade = prompt("Digite sua cidade: ")
    let idade = prompt("Digite sua idade: ")

    console.log("Nome digitado: ")
    console.log("Cidade digitada: ")
    console.log("Idade digitada: ")

    let voto;

    if (idade < 16) {
        voto = "Você ainda não pode votar"
    }
    else {
        voto = "Você já pode votar!"
    }
    alert("Obrigado(a), " + nome + "! Suas informações foram registradas com sucesso")

    document.getElementById("resultado").innerHTML = `
    <h2>Resultado:</h2>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Cidade:</strong> ${cidade}</p>
    <p><strong>Idade:</strong> ${idade}</p>
    <p><strong>Situação:</strong> ${voto}</p>
    `;
}
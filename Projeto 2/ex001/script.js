function comecar() {
    
    alert("Seja bem-vindo(a)! Vamos começar.");
    
    let nome = prompt("Digite seu nome");
    let idade = prompt("Digite a sua idade")
    
    console.log("nome digitado: ")
    console.log("Idade digitada: ")
   
    let situacao;
    if (idade< 18) {
        situacao = "Você é menor de idade"
    } 
    else {
        situacao = "Você é maior de idade"
    }
     
    alert("Olá " + nome + "! Seus dados foram recebidos com sucesso")

    document.getElementById("resultado").innerHTML = `
        <h2>Resultado</h2>
        <p><strong>Nome</strong> ${nome}</p>
        <p><strong>Idade</strong> ${idade} anos </p>
        <p><strong>Situação</strong> ${situacao}</p>
    `;
}
   
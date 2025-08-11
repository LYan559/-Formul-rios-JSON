function EnviarFormulario() {
    console.log("Apertou no botão")

    //Capturar os valores e criar váriavel para o objeto JSON
    let contaCliente = new Object();
 
    contaCliente.nome = document.getElementById("nome").value;
    contaCliente.sobrenome = document.getElementById("sobrenome").value;
    contaCliente.apelido = document.getElementById("apelido").value;
    contaCliente.dataDeNascimento = document.getElementById("dataDeNascimento").value;
    contaCliente.email = document.getElementById("email").value;
    contaCliente.senha = document.getElementById("senha").value;
    contaCliente.rg = document.getElementById("rg").value;
    contaCliente.cpf = document.getElementById("cpf").value;
    contaCliente.nacionalidade = document.getElementById("nacionalidade").value;
    contaCliente.naturalidade = document.getElementById("naturalidade").value;
    contaCliente.altura = document.getElementById("altura").value;
    contaCliente.peso = document.getElementById("peso").value;
   
    //Converter para STRING JSON
    let meuJson = JSON.stringify(contaCliente)

    console.log(meuJson)
    console.log(contaCliente.valueOf())

    document.querySelectorAll('input').forEach(input => input.value = "");
}


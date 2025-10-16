function verificarNota() {

    var nota1 = parseFloat(document.getElementById("n1").value)
    var nota2 = parseFloat(document.getElementById("n2").value)
    var nota3 = parseFloat(document.getElementById("n3").value)

    var saida = document.getElementById("result")

    var resultado = (nota1 + nota2 + nota3) / 3

    console.log(resultado)

    if (resultado <= 7) {
        saida.textContent = "REPROVADO" + " - " + resultado.toFixed(2)
    } else {
        saida.textContent = "APROVADO" + " - " +  resultado.toFixed(2)
    }
}
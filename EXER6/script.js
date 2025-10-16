
function somar(){
    const valor1 = parseFloat(document.getElementById("vlr1").value) 
    const valor2 = parseFloat(document.getElementById("vlr2").value) 
    const resultado = document.getElementById("result")

    const total = (valor1 + valor2) - 5

    resultado.textContent = total
}

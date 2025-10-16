function calcQuadrado() {

    var ladoQdd = parseFloat(document.getElementById("lado").value)
    var resultado = document.getElementById("result")

    var area = ladoQdd * ladoQdd

    resultado.textContent = area
}
function verificaridade(){

    var idade = document.getElementById("idade").value 
    var resultado = document.getElementById("result")

  if(idade > 18 || idade == 18){
    resultado.textContent = "É maior de idade"
  }else {
    resultado.textContent = "É menor de idade"
  }
}





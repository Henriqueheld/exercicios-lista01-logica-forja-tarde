function descricao(){

   var nome = document.getElementById("nome").value
   var descricao = document.getElementById("desc").value
   var idade = parseFloat(document.getElementById("idade").value)
   var genero = document.getElementById("gen").value
   var hobby = document.getElementById("hobby").value

   var resu1 = document.getElementById("resu1")
   var resu2 = document.getElementById("resu2")
   var resu3 = document.getElementById("resu3")
   var resu4 = document.getElementById("resu4")
   var resu5 = document.getElementById("resu5")

   resu1.textContent = "Nome: "+ nome
   resu2.textContent = "Descrição: "+ descricao
   resu3.textContent = "idade: "+ idade
   resu4.textContent = "genero: "+ genero
   resu5.textContent = "hobby: "+ hobby

}
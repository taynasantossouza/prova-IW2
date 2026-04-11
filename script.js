let botao = document.getElementById("botao");
let input = document.getElementById("caixinha");
let lista = document.getElementById("lista");
let resultado = document.getElementById("resultado");
let li = document.getElementById("linha");


botao.addEventListener("click", function () {
    let texto = input.value;

    if (texto === "") return; 
    let li = document.createElement("li");
    li.textContent = texto + " "; 

    let btnApagar = document.createElement("button");
    btnApagar.textContent = "Concluido";
    
    btnApagar.addEventListener("click", function() {
        li.remove(); 
    });

  
    li.appendChild(btnApagar);
    lista.appendChild(li);

    input.value = "";
    input.focus();
});


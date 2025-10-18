function sendText() {
    
    const text = document.getElementById("text");
    const total = text.value.length;

    if (total < 5 || total > 100) {
        alert("Erro: número de caracteres inválido. Deve ser entre 5 e 100.");
    } else {
        alert("Texto enviado com sucesso!");
    }
    
 
    

}

function checkTextarea(event) {
    const text = document.getElementById("text");
    const erro = document.getElementById("errorMessage");

    const total = text.ariaValu.length;

    erro.textContent =
        total > 5 || < 100 ? "erro nuemero de caracteres invalido" : `${totpal} caracteres`;


}
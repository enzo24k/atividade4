let modohomemaranha = true;

function trocarModo() {
    const body = document.getElementById("body");
    const texto = document.getElementById("texto");

    if (modohomemaranha) {
        body.style.background = "#000000"; 
        texto.innerText = "Modo venom Ativado";
    } else {
        body.style.background = "#ff0101"; 
        texto.innerText = "Modo homem aranha Ativado";
    }

    modohomemaranha = !modohomemaranha;
}
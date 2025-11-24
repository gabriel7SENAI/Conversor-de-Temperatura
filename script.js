let inputCelsius = document.getElementById("celsius")
let botaoConverter = document.getElementById("converter")
let resultado = document.getElementById("resultado")

botaoConverter.addEventListener("click", () => {
    let inputCelsius = Number(document.getElementById("celsius").value);
    resultado.innerText = (inputCelsius * 9 / 5) + 32 + "°F"
})
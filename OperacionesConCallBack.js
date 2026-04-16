function calcularConCallback(num1, num2, callback) {
    setTimeout(() => {
        const resultado = num1 + num2;
        callback(resultado);
    }, 2000);
}

console.log("Iniciando la suma");
calcularConCallback(5, 10, (resultado) => {
    console.log("El resultado de la suma es: " + resultado);
});
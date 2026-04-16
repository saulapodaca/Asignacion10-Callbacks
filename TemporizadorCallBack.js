function temporizador(mensaje, callback){
    setTimeout(() => {
        console.log(mensaje);
        callback();
    }, 3000);
}

console.log("Dale dale dale no pierdas el tino");

temporizador("El tiempo se acabó", () => {
    console.log("Fin del temporizador");
});
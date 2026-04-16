function cortarIngredientes(ingredientes, callback) {
    setTimeout(() => {
        console.log("Cortando: " + ingredientes);
        callback();
    }, 2000);
}

function cocinar(accion, callback) {
    setTimeout(() => {
        console.log("Cocinando: " + accion);
        callback();
    }, 3000);
}

function servirPlato(plato, callback){
    setTimeout(() => {
        console.log("Sirviendo: " + plato);
        callback();
    }, 1000);
}

function prepararReceta(plato, callback) {
  console.log("Iniciando la preparación de la receta: " + plato);
  cortarIngredientes("vegetales",()=>{
    cocinar("saltear",()=>{
      cortarIngredientes("cortar pollo", ()=>{
        cocinar("freir", ()=>{
          cocinar("mezclar todo", ()=>{
            servirPlato("plato final", callback); 
          });
        });
      });
    });
  });
}

prepararReceta("pollo a la wok", ()=>{console.log("Receta completada")});
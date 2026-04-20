const btnPiedra = document.querySelector("#piedra"),
    btnPapel = document.querySelector("#papel"),
    btnTijera = document.querySelector("#tijera"),
    btnFuego = document.querySelector("#fuego"),
    btnEsponja = document.querySelector("#esponja"),
    btnAgua = document.querySelector("#agua"),
    btnAire = document.querySelector("#aire");


let seleccion = "";
let seleccionBot = "";


const opciones = [
    btnPiedra, 
    btnPapel, 
    btnTijera, 
    btnFuego, 
    btnEsponja, 
    btnAgua, 
    btnAire
].forEach((btn)=> {
    btn.addEventListener("click", ()=> {
        seleccion = btn.dataset.opcion;
        opcionBot();
        Ganador();
    })
})   


const opcionBot = ()=> {
    let opcion = Math.floor(Math.random() * 7) + 1;
    
    switch(opcion){
        case 1:
            seleccionBot = "piedra";
            console.log("bot piedra");
            break;
        case 2:
            seleccionBot = "papel";
            console.log("bot papel");
            break;
        case 3:
            seleccionBot = "tijera";
            console.log("bot tijera");
            break;
        case 4:
            seleccionBot = "fuego";
            console.log("bot fuego");
            break;
        case 5:
            seleccionBot = "esponja";
            console.log("bot esponja");
            break;
        case 6:
            seleccionBot = "agua";
            console.log("bot agua");
            break;
        case 7:
            seleccionBot = "aire";
            console.log("bot aire");
            break;
    }
}

const Ganador = ()=> {
    if(seleccion === seleccionBot) {
        console.log("empate")
    }
    /* Papel */
    else if(seleccion == "papel" && seleccionBot == "piedra"){
        console.log("Ganaste");
    }
    else if(seleccion == "papel" && seleccionBot == "aire"){
        console.log("Ganaste");
    }
    else if(seleccion == "papel" && seleccionBot == "agua"){
        console.log("Ganaste");
    }
    /* Piedra */
    else if(seleccion == "piedra" && seleccionBot == "tijera"){
        console.log("Ganaste");
    }
    else if(seleccion == "piedra" && seleccionBot == "fuego"){
        console.log("Ganaste");
    }
    else if(seleccion == "piedra" && seleccionBot == "esponja"){
        console.log("Ganaste");
    }
    /* tijera */
    else if(seleccion == "tijera" && seleccionBot == "papel"){
        console.log("Ganaste");
    } 
    else if(seleccion == "tijera" && seleccionBot == "esponja"){
        console.log("Ganaste");
    } 
    else if(seleccion == "tijera" && seleccionBot == "aire"){
        console.log("Ganaste");
    } 
    /* fuego */
    else if(seleccion == "fuego" && seleccionBot == "papel"){
        console.log("Ganaste");
    }
    else if(seleccion == "fuego" && seleccionBot == "esponja"){
        console.log("Ganaste");
    }
    else if(seleccion == "fuego" && seleccionBot == "tijeras"){
        console.log("Ganaste");
    }
    /* esponja */
    else if(seleccion == "esponja" && seleccionBot == "papel"){
        console.log("Ganaste");
    }
    else if(seleccion == "esponja" && seleccionBot == "aire"){
        console.log("Ganaste");
    }
    else if(seleccion == "esponja" && seleccionBot == "agua"){
        console.log("Ganaste");
    }
    /* aire */
    else if(seleccion == "aire" && seleccionBot == "agua"){
        console.log("Ganaste");
    }
    else if(seleccion == "aire" && seleccionBot == "piedra"){
        console.log("Ganaste");
    }
    else if(seleccion == "aire" && seleccionBot == "fuego"){
        console.log("Ganaste");
    }
    /* agua */
    else if(seleccion == "agua" && seleccionBot == "piedra"){
        console.log("Ganaste");
    }
    else if(seleccion == "agua" && seleccionBot == "fuego"){
        console.log("Ganaste");
    }
    else if(seleccion == "agua" && seleccionBot == "tijeras"){
        console.log("Ganaste");
    }
    
    /* Perder */
    else {
        console.log("perdiste");
    }
}
const cabina = document.getElementById('cabina');
const indicador = document.querySelector('.indicador');
const estado = document.getElementById('estado');

const botonArbrir = document.getElementById('abrir');
const botonCerrar = document.getElementById('cerrar');
const botonesPlanta = document.querySelectorAll("[data-planta]");
const botones = document.querySelectorAll('button');

const alturas = [0, 145, 290];
const velocidad = 75;
const tiempoPuertas = 1000;

let posicion = 0;
let plantaActual = 0;
let ocupado = false;

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function bloquearBotones(bloquear) {
    botones.forEach(boton => {
        boton.disabled = bloquear;
    });
}

function activarFinalDeCarrera(planta) {
    plantaActual = planta;
    indicador.textContent = `Planta ${planta}`;
}

botonArbrir.addEventListener('click', () => {
    if (ocupado) return;
    cabina.classList.add('abierta');
});

botonCerrar.addEventListener('click', () => {
    if (ocupado) return;
    cabina.classList.remove('abierta');
});

botonesPlanta.forEach(boton => {
    boton.addEventListener("click", () => {
        const destino = Number(boton.dataset.planta);
        viajar(destino);
    })
});

async function viajar(destino) {
    if (ocupado) return;
    if (destino === plantaActual) {
        cabina.classList.add('abierta');
        return;
    }

    ocupado = true;
    bloquearBotones(true);

    estado.textContent = 'Cerrando puertas...';
    cabina.classList.remove('abierta');

    await esperar(tiempoPuertas);

    const alturaDestino = alturas[destino];
    const direccion = alturaDestino > posicion ? 1 : -1;

    estado.textContent = direccion === 1 ? 'Subiendo...' : 'Bajando...';

    let tiempoAnterior = performance.now();

    function animar(tiempoActual) {
        const segundos = (tiempoActual - tiempoAnterior) / 1000;
        tiempoAnterior = tiempoActual;

        const posicionAnterior = posicion;
        const avance = velocidad * segundos * direccion;

        posicion = direccion === 1
            ? Math.min(posicion + avance, alturaDestino)
            : Math.max(posicion + avance, alturaDestino);

        cabina.style.bottom = `${posicion}px`;

        const orden = direccion === 1 ? [0, 1, 2] : [2, 1, 0];

        for (const planta of orden) {
            const altura = alturas[planta];

            const cruzado = direccion === 1
                ? posicionAnterior < altura && posicion >= altura
                : posicionAnterior > altura && posicion <= altura;
            
            if (cruzado) {
                activarFinalDeCarrera(planta);
            }
        }

        if (posicion === alturaDestino) {
            terminarViaje(destino);
        } else {
            requestAnimationFrame(animar);
        }
    }

    requestAnimationFrame(animar);
}

async function terminarViaje(destino) {
    estado.textContent = `FC${destino} activado. Abriendo puertas...`;
    cabina.classList.add("abierta");

    await esperar(tiempoPuertas);

    estado.textContent = `Parado. FC${destino} activado.`;
    ocupado = false;
    bloquearBotones(false);
}
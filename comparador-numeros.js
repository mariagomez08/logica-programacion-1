
const obtener = id => document.getElementById(id);

const botonCalcular = obtener("btnCalcular")
const entrada1 = obtener("input1")
const entrada2 = obtener("input2")
const entrada3 = obtener("input3")
const inputVacio = obtener("input-vacio")
const numeroMenor = obtener("numMenor")
const numeroMedio = obtener("numMedio")
const numeroMayor = obtener("numMayor")

function obtenerNumero(input) {
    const numero = input.value;
    return parseInt(numero); //convertir numero
}

function ordenarLista(listaNumeros) {
    return listaNumeros.sort((a, b) => a - b);
}

function mostrarFicha(lista) {
    numeroMenor.textContent = lista[0]
    numeroMedio.textContent = lista[1]
    numeroMayor.textContent = lista[2]
}

botonCalcular.addEventListener("click", () => {
    if (entrada1.value == "" && entrada2.value == "" && entrada3.value == "") {

        const mensaje = `Ingresa 3 numeros!`
        inputVacio.textContent = mensaje

    } else if (entrada1.value === entrada2.value && entrada2.value === entrada3.value) {
        const mensaje = `Los 3 numeros son iguales!`
        inputVacio.textContent = mensaje

    } else {
        let num1 = obtenerNumero(entrada1);
        let num2 = obtenerNumero(entrada2);
        let num3 = obtenerNumero(entrada3);

        let array = [num1, num2, num3]

        let listaOrdenada = ordenarLista(array);
        mostrarFicha(listaOrdenada)
        inputVacio.textContent = ""
    }


})



//1. Tienes un array con las calificaciones de 10 estudiantes. Calcula el promedio de todas las calificaciones.

const calificaciones = [2.1, 3.5, 2.6, 3.0, 4.0, 4.5, 3.8, 5.0, 4.2, 3.3];
for (let i = 0; i < calificaciones.length; i++) {
    console.log(calificaciones[i]);
}
let suma = 0;
for (let i = 0; i < calificaciones.length; i++) {
    suma += calificaciones[i];
}
let promedio = suma / calificaciones.length;
console.log("El promedio de las calificaciones es: " + promedio);
console.log("-----------------------");

//2. Dado un array de temperaturas registradas durante una semana, encuentra la temperatura máxima y mínima.

const temperaturas = [20, 35, 79, 50, 68, 14, 61];
let maxTemp = temperaturas[0];
let minTemp = temperaturas[0];
for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > maxTemp) {
        maxTemp = temperaturas[i];
    }
    if (temperaturas[i] < minTemp) {
        minTemp = temperaturas[i];
    }
}
console.log("La temperatura máxima es: " + maxTemp);
console.log("La temperatura mínima es: " + minTemp);
console.log("-----------------------");

//3. Tienes un array con los colores favoritos de estudiantes.Cuenta cuántas veces aparece cada color.

const colores = ["verde", "negro", "azul", "morado", "amarillo", "azul", "rojo" , "verde"];
const conteoColores = {};
for (let i = 0; i < colores.length; i++) {
    const color = colores[i];
    if (conteoColores[color]) {
        conteoColores[color]++;
    } else {
        conteoColores[color] = 1;
    }
}   
console.log("Conteo de colores favoritos: ", conteoColores);
console.log("-----------------------");

// 4. Dado un array de ventas mensuales de una tienda, encuentra cuántas ventas están por encima del promedio.

const ventas = [6500, 8000, 185000, 45000, 170000, 23500, 16000];
let sumaVentas = 0;
for (let i = 0; i < ventas.length; i++) {
    sumaVentas += ventas[i];
}
let promedioVentas = sumaVentas / ventas.length;
let contadorVentasEncimaPromedio = 0;
for (let i = 0; i < ventas.length; i++) {
    if (ventas[i] > promedioVentas) {
        contadorVentasEncimaPromedio++;
    }
}
console.log("Número de ventas por encima del promedio: " + contadorVentasEncimaPromedio);
console.log("-----------------------");

//5. Tienes un array con las edades de un grupo de personas.Calcula la mediana (valor central cuando los datos están ordenados).

{
let edades = [17, 18, 19, 20, 22, 28, 33, 35, 40, 41, 51, 55, 60];
let n = edades.length;
let mediana = 0;

if (n % 2 !== 0) {
    mediana = edades[Math.floor(n / 2)];
} else {
    mediana = (edades[n / 2 - 1] + edades[n / 2]) / 2;
}

console.log('La mediana es: ' + mediana);
}
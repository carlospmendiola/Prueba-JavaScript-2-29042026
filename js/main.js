/* EJERCICIO 1: Hacer un programa que:

Solicite al usuario el ingreso por teclado de 3 notas
Saque la media de las notas
Muestre por pantalla
Si la nota es menor que 5 'SUSPENSO'
Si la nota es mayor o igual 5 y menor que 7 'APROBADO'
Si es mayor o igual que 7 y menor o igual que 10 'sobresaliente' */

let nota1 = Number(prompt("Introduce la primera nota:"));
let nota2 = Number(prompt("Introduce la segunda nota:"));
let nota3 = Number(prompt("Introduce la tercera nota:"));
let media = (nota1 + nota2 + nota3)/3;
let resultado;

if (media < 5){
  resultado = "SUSPENSO"
} else if (media>= 5 && media <7) {
  resultado = "APROBADO"
} else {
  resultado = "SOBRESALIENTE"
}
alert(`Tu nota media es ${media} Has sacado un ${resultado}`);


/* EJERCICIO 2: Hacer un programa que:
Ingreso de un numero por teclado
Muestre por pantalla si ese numero es de 1 cifra 2 cifras o 3 cifras */
let numeroTeclado = Number(prompt("Escribe un número:"));
let cifras;
if (numeroTeclado<10){
  cifras = "1 cifra"
} else if (numeroTeclado<100) {
  cifras = "2 cifras"
} else {
  cifras = "3 cifras"
}

alert(`El número que has escrito es ${numeroTeclado} y tiene ${cifras}`)

/* EJERCICIO 3: Solicite al usuario que escriba un color. Si ese color existe que lo traduzca al inglés, sino que muestre un mensaje de error */
let escribeColor = prompt("Escribe un color cualquiera");
let traduccion;

switch (escribeColor) {
  case "azul":
    traduccion = "blue"
    break;
  case "rojo":
    traduccion = "red"
    break;
    case "verde":
    traduccion = "green"
    break;
  default:
}
if (traduccion){
  alert(`Has escrito ${escribeColor} y su traducción al inglés es ${traduccion}`)
  } else {
    alert (`El color ${escribeColor} no tiene traducción, lo siento`)
  }

    

/* EJERCICIO 4: Se solicita al usuario que ingrese por teclado 10 números, el programa devolverá:

Cuantos son positivos
Cuantos son negativos
Cuantos son pares */
 

/* EJERCICIO 5: Se solicitan 10 números enteros comprendidos entre 1 y 500, estos números se almacenarán en un array.

Almacenar todos los números en un array
Almacenar en otro array los números comprendidos entre el 1 y 250
Almacenar en otro array los números comprendidos entre el 251 y 500 */



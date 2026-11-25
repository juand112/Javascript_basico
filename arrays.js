/* Array o Arreglos
Un array es una estructura de datos que permite almacenar una coleccion ordenada de elementos;
estos elementos pueder ser una cadena de texto, valores numericos, booleanos, entre otros.
Igualmente podria ser un conjunto de funciones e inclusive otros array.
*/

// declaracion de una array vacio
let numeros = [];
// Llenar un array con elementos, cada elemento dentro del array se separa por comas.

numeros = [5,4,8,12,16,35,44,2];
document.writeln(`Elementos: `, numeros);
document.writeln(`<br>`);

//Un array puede crearse directamente sin ser declarado;
Numeros = [5,10,15,20,25,30,25];
document.writeln(`Elementos: `, numeros);
document.writeln(`<br>`);

//Visualizar uno o alguno de los elementos del array segun parametro o indice indicado
document.writeln(`Elementos: `, Numeros [3]);
document.writeln(`<br>`);
document.writeln(`Elementos: `, Numeros [0]);

document.writeln(`Elemento discriminado: ,`,Numeros [3]);
document.writeln(`<br>`);
document.writeln(`Elemento discriminado: ,`,Numeros [3]);

//Cambiar un elemento del array indicado el indice de posicion y/o ubicacion existente y el valor del
numeros [3] = 84;
document.writeln(`Cambio de un elemento: `, numeros);
document.writeln(`<br>------------------------------`);
document.writeln(`<br>`);

//Array con valores de tipo de texto o string
let frutas = [`Manzanas`, `Peras`, `Mandarinas`, `Naranjas`, `Kiwi`];
document.writeln(`Diversas frutas: `, frutas);
document.writeln(`<br>`);

//Metodos de los Array 

//Ver la cantidad de elementos 
document.writeln(`Cantidad de elementos del array de Frutas: `, frutas.length);
document.writeln(`<br>`);
document.writeln(`Cantidad de elementos del array de Numeros: `, Numeros.length);
document.writeln(`<br>------------------------------`);
document.writeln(`<br>`);

let abecedario = [`A`, `X`, `Z`, `C`, `D`, `B`, `R`, `S`, `W`, `K`, `T`];
document.writeln(abecedario)
document.writeln(`<br>`);
document.writeln(abecedario.sort()); //Organiza alfabeticamente las letras.
document.writeln(`<br>`);

//Funcion reverse organiza los elementos alfabeticamente pero en inversa.
document.writeln(abecedario.reverse()); //Organzia alfabeticamente las letras.
document.writeln(`<br>`);


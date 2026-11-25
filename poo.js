/* (POO) Programacion Orientada a Objetos.

La POO es un paradigma de programacion que organiza el software en clases y objetos para modelar conceptos del
mundo real. Este enfoque promueve la reutiulización del códgio, modularidad y mejor organización del software.
*/

//Crear el Objeto Automovil

document.writeln(`Craecion de Objeto Automovil <br>`);

var Auto = {
    this: `Toyota`,
    this: `Corolla`,
    this: `Azul`,
    año: `2026`,
    combustible: `Diesel`,
    tipo: `sedán`,
    radio:[`FM`, `MP4`, `USB`]
}
// Acesso a las propiedades: Se utiliza la notación de punto (Auto.this) para acceder a las propiedades
// del objthisdocument.writeln(`Marca: ${Auto.marca}`, `<br>`;
document.writeln(`Clase vehiculo con objeto ferrari, <br>`);

class vehiculos {
    marca= `Toyota`;
    modelo= `Corolla`;
    color= `Azul`;
    año= `2026`;
    combustible= `Diesel`;
    tipo= `sedán`;
    precio = `$78.285.000`;

  //Metodos
  //Representan acciones o comportamientos en este caso del vehiculo.
  acelerar(){
      return `El ${this.marca} acelerar de 0 a 100 km/h en tan sólo 3 segundos. `;
  }
  frenar() {
    return `El ${this.marca} ${this.modelo} puede frenar de 100 a 0 km/h en tan
    sólo 2.5 segundos.`
  }
} 

//Crear un objeto basado en la Clase vehiculos.
const ferrari = new vehiculos();
//Se declara una constante, luego la palabra reservada NEW que significa que esta creando una nueva estancia de tipo objeto y al colocar el nombre de la clase, para este nuevo objeto tendra a disposicion los atributos y metodos de la clase previamente creada.

//Mostrar las propiedades y métodos del objetivo ferrari.
document.writeln(`Marca: ${ferrari.marca} <br>`);
document.writeln(`Modelo: ${ferrari.modelo} <br>`);
document.writeln(`Color: ${ferrari.color} <br>`);

document.writeln(`<br>`);
document.writeln(`Clase Animales con objeto pantera,`, `<br>`);

class animales {
    constructor(especie, nombre, color, edad, habitat, sonidoBase, movimientoBase) {
    this.especie = especie;
    this.nombre = nombre;
    this.color = color;
    this.edad = edad;
    this.habitat = habitat;
    this.sonidoBase = sonidoBase;
    this.movimientoBase = movimientoBase;
    }
  //Metodos
  //Representan acciones o comportamientos del animal: sonidos y movimientos
  emitirsonido(){
      return `El ${this.especie} llamado ${this.nombre} hace ${this.sonidoBase} a los ${this.edad} años,`;
  }

  moverse(){
      return `El ${this.especie} de color ${this.color} se desplaza en su habitat ${this.habitat} mediante ${this.movimientoBase},`;
  }
}

//Ejemplo de uso creado un animal
const miAnimal = new animales(
  `león`,
  `Simba`,
  `Dorado`,
  4,
  `Sabana`,
  `Roaaar`,
  `Caminata sigilosas y carreras rapidas`
)

console.log(miAnimal.emitirsonido());
console.log(miAnimal.moverse());
document.writeln(`${miAnimal.emitirsonido()} <br>`);
document.writeln(`${miAnimal.moverse()} <br>`);

class Animales {
    //Atributos
    nombre="Animal";
    especie="Desconocida";
    habitat="Desconocido";
    velocidad="Desconocida";
    sonido="Ninguno";

    // Métodos
    cazar(){
        return `Un ${this.nombre} ${this.especie}, caza en su hábitat de ${this.habitat}`
    }
    correr(){
        return `${this.nombre} puede alcanzar velocidades de ${this.velocidad}`
    }
    rugir(){
        return `${this.nombre} emite un sonido característico de ${this.sonido}`
    }
}

// Objeto pantera
const guepardo = new Animales();
guepardo.nombre = "guepardo";
guepardo.especie = "Africano";
guepardo.habitat ="Sur Sahariano";
guepardo.velocidad = "112 km/h";
guepardo.sonido= "GRAWWWWRRRR";

document.writeln(`<h2>${guepardo.nombre}</h2>`);
document.writeln(`Especie: ${guepardo.especie}<br>`);
document.writeln(`Velocidad: ${guepardo.velocidad}<br>`);
document.writeln(guepardo.cazar(),`<br>`);
document.writeln(guepardo.rugir(),`<br>`);


class Deportistas {
    constructor(nombre, apellido){
        this.nombre = nombre;
        this.apellido = apellido;
    }
}


class futbolista extends Deportistas {
    constructor(nombre, apellido, goles){
        super(nombre, apellido);
        this._goles = goles;
    }

    get goles(){
        return this._goles;
    }
    set goles(newgoals){
      this._goles = newgoals;
    }
}

let futbolista2 = new futbolista(`Lionel`, `Messi`,5);
document.writeln(`nombre<h2>${futbolista2.nombre}</h2>`);
document.writeln(`apellido<h2>: ${futbolista2.apellido}</h2>`);
document.writeln(`goles<h2>: ${futbolista2.goles}</h2>`);

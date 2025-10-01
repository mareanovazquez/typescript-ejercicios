let saludo = 'Hola mundo';
console.log(saludo);

let nombre: string = 'Juan';
let edad: number = 23;
let esMayor: boolean = true;

let colores: string[] = ['rojo', 'verde', 'azul'];
let numeros: Array<number> = [1, 2, 3, 4, 5];

enum DiasSemana {
    Lunes,
    Martes,
    Miercoles,
    Jueves,
    Viernes,
    Sabado,
    Domingo
}

let hoy: DiasSemana = DiasSemana.Lunes;

// Funciones con tipos y parámetros de retorno

function saludar(nombre: string): string {
    return `Hola cómo estás ${nombre}`;
}

function saludar2(nombre: string): void {
    console.log(`Hola cómo estás saludo 2  ${nombre}`);
}

saludar2("Juan")


class Producto {
    constructor(public nombre: string, public precio: number) { }
    mostrarDetalles(): void {
        console.log(`El producto ${this.nombre} tiene un precio de ${this.precio}`);
    }
}


type color = 'rojo' | 'verde' | 'amarillo';

let miColor: color = 'rojo';

function duplicar<T>(valor: T) {
    return valor;
}
const numeroDuplicado = duplicar(5);
const textoDuplicado = duplicar('Hola');

interface Persona {
    nombre: string;
    edad: number;
dirección:{
        calle:string;
        numero:number;
}}

    const persona: Persona = {
        nombre: 'Ana',
        edad: 30,
        dirección:{
            calle:'Calle Falsa',
            numero:123
        }
    };
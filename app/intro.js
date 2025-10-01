let saludo = 'Hola mundo';
console.log(saludo);
let nombre = 'Juan';
let edad = 23;
let esMayor = true;
let colores = ['rojo', 'verde', 'azul'];
let numeros = [1, 2, 3, 4, 5];
var DiasSemana;
(function (DiasSemana) {
    DiasSemana[DiasSemana["Lunes"] = 0] = "Lunes";
    DiasSemana[DiasSemana["Martes"] = 1] = "Martes";
    DiasSemana[DiasSemana["Miercoles"] = 2] = "Miercoles";
    DiasSemana[DiasSemana["Jueves"] = 3] = "Jueves";
    DiasSemana[DiasSemana["Viernes"] = 4] = "Viernes";
    DiasSemana[DiasSemana["Sabado"] = 5] = "Sabado";
    DiasSemana[DiasSemana["Domingo"] = 6] = "Domingo";
})(DiasSemana || (DiasSemana = {}));
let hoy = DiasSemana.Lunes;
// Funciones con tipos y parámetros de retorno
function saludar(nombre) {
    return `Hola cómo estás ${nombre}`;
}
function saludar2(nombre) {
    console.log(`Hola cómo estás saludo 2  ${nombre}`);
}
saludar2("Juan");
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
    mostrarDetalles() {
        console.log(`El producto ${this.nombre} tiene un precio de ${this.precio}`);
    }
}
let miColor = 'rojo';
function duplicar(valor) {
    return valor;
}
const numeroDuplicado = duplicar(5);
const textoDuplicado = duplicar('Hola');
const persona = {
    nombre: 'Ana',
    edad: 30,
    dirección: {
        calle: 'Calle Falsa',
        numero: 123
    }
};
export {};
//# sourceMappingURL=intro.js.map
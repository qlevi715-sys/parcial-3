//trabajo hecho por Kevin salgado y Olmert Quintanilla


// Importamos readline para interactuar con la consola
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Array donde guardaremos los contactos
let contactos = [];

/* MENÚ PRINCIPAL
Muestra las opciones de la agenda y dirige a la función correspondiente según la elección del usuario */
function menu() {
    console.log("\n=== AGENDA DE CONTACTOS ===");
    console.log("1. Agregar contacto");
    console.log("2. Buscar contacto por nombre");
    console.log("3. Actualizar contacto");
    console.log("4. Eliminar contacto");
    console.log("5. Listar todos");
    console.log("6. Salir");

    rl.question("Elige una opción: ", opcion => {
        switch (opcion) {
            case "1": agregar(); break;
            case "2": buscar(); break;
            case "3": actualizar(); break;
            case "4": eliminar(); break;
            case "5": listar(); break;
            case "6":
                console.log("Saliendo...");
                rl.close(); // Cerramos la interfaz
                break;
            default:
                console.log("Opción inválida.");
                menu(); // Repetimos el menú si la opción es incorrecta
        }
    });
}

/* AGREGAR CONTACTO
Pide los datos del contacto y lo agrega al array */
function agregar() {
    rl.question("Nombre: ", nombre => {
        rl.question("Teléfono: ", telefono => {
            rl.question("Correo: ", correo => {
                contactos.push({ nombre, telefono, correo }); // Guardamos como objeto
                console.log("Contacto agregado.");
                menu();
            });
        });
    });
}

/* BUSCAR CONTACTO
Busca un contacto por nombre (sin diferenciar mayúsculas/minúsculas) */
function buscar() {
    rl.question("Ingresa el nombre a buscar: ", nombre => {
        const encontrado = contactos.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
        if (encontrado) console.log("Contacto encontrado:", encontrado);
        else console.log("No existe.");
        menu();
    });
}

/* ACTUALIZAR CONTACTO
Permite modificar teléfono y correo de un contacto existente */
function actualizar() {
    rl.question("Nombre del contacto a actualizar: ", nombre => {
        const index = contactos.findIndex(c => c.nombre.toLowerCase() === nombre.toLowerCase());
        if (index === -1) {
            console.log("No existe el contacto.");
            return menu();
        }

        rl.question("Nuevo teléfono: ", telefono => {
            rl.question("Nuevo correo: ", correo => {
                contactos[index].telefono = telefono;
                contactos[index].correo = correo;
                console.log("Contacto actualizado.");
                menu();
            });
        });
    });
}

/* ELIMINAR CONTACTO
Busca un contacto por nombre y lo elimina del array */
function eliminar() {
    rl.question("Nombre del contacto a eliminar: ", nombre => {
        const index = contactos.findIndex(c => c.nombre.toLowerCase() === nombre.toLowerCase());
        if (index === -1) {
            console.log("No existe.");
            return menu();
        }
        contactos.splice(index, 1); // Eliminamos el contacto
        console.log("Contacto eliminado.");
        menu();
    });
}

/* LISTAR CONTACTOS
Muestra todos los contactos almacenados */
function listar() {
    console.log("\n--- CONTACTOS ---");
    if (contactos.length === 0) console.log("No hay contactos.");
    contactos.forEach(c => console.log(c));
    menu();
}

// Ejecutamos el menú principal
menu();


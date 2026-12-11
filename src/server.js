import app from "./app.js";

const { config, ServiceManager } = app;

console.log(`Proyecto iniciado en modo ${config.nodeEnv} (puerto configurado: ${config.port})`);

const manager = new ServiceManager();

// ----- agregar servicios -----
console.log("\n--- Agrego servicios ---");

const corte = manager.addService({
  name: "Corte de pelo",
  description: "Corte clasico con lavado incluido",
  duration: 30,
  price: 8000,
  category: "Peluqueria",
  available: true,
});
console.log("Agregado:", corte);

const masaje = manager.addService({
  name: "Masaje descontracturante",
  description: "Masaje de espalda y cuello",
  duration: 60,
  price: 15000,
  category: "Bienestar",
  available: false,
});
console.log("Agregado:", masaje);

const consulta = manager.addService({
  name: "Consulta nutricional",
  description: "Primera consulta con plan de alimentacion",
  duration: 45,
  price: 12000,
  category: "Salud",
  available: true,
});
console.log("Agregado:", consulta);

// ----- servicio incompleto -----
console.log("\n--- Intento agregar un servicio incompleto ---");
try {
  manager.addService({
    name: "Manicura",
    price: 6000,
  });
} catch (error) {
  console.log("Error:", error.message);
}

// ----- listar -----
console.log("\n--- Todos los servicios ---");
console.log(manager.getServices());

// ----- buscar por id -----
console.log("\n--- Busco el servicio con id 2 ---");
console.log(manager.getServiceById(2));

console.log("\n--- Busco un id que no existe (99) ---");
const noExiste = manager.getServiceById(99);
console.log(noExiste === null ? "No se encontro el servicio con id 99" : noExiste);

// ----- actualizar -----
console.log("\n--- Actualizo el servicio 1 (precio y disponibilidad, intento cambiar el id) ---");
const actualizado = manager.updateService(1, { price: 9500, available: false, id: 50 });
console.log(actualizado);

console.log("\n--- Intento actualizar un id que no existe (99) ---");
const resultadoUpdate = manager.updateService(99, { price: 1000 });
console.log(resultadoUpdate === null ? "No se puede actualizar: el servicio con id 99 no existe" : resultadoUpdate);

// ----- eliminar -----
console.log("\n--- Elimino el servicio 3 ---");
console.log("Eliminado:", manager.deleteService(3));

console.log("\n--- Intento eliminar un id que no existe (99) ---");
const resultadoDelete = manager.deleteService(99);
console.log(resultadoDelete === null ? "No se puede eliminar: el servicio con id 99 no existe" : resultadoDelete);

console.log("\n--- Servicios al final ---");
console.log(manager.getServices());

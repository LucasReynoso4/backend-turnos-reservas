// error con codigo 400 para cuando los datos que llegan no son validos
const errorDeValidacion = (mensaje) => {
  const error = new Error(mensaje);
  error.status = 400;
  return error;
};

class ServiceManager {
  constructor() {
    this.services = [];
    this.nextId = 1;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    const service = this.services.find((s) => s.id === Number(id));

    if (!service) {
      return null;
    }

    return service;
  }

  validarTipos(datos) {
    if (datos.duration !== undefined && (typeof datos.duration !== "number" || datos.duration <= 0)) {
      throw errorDeValidacion("La duracion tiene que ser un numero mayor a 0 (en minutos)");
    }

    if (datos.price !== undefined && (typeof datos.price !== "number" || datos.price < 0)) {
      throw errorDeValidacion("El precio tiene que ser un numero valido");
    }

    if (datos.available !== undefined && typeof datos.available !== "boolean") {
      throw errorDeValidacion("available tiene que ser true o false");
    }
  }

  addService(serviceData) {
    if (!serviceData) {
      throw errorDeValidacion("No se enviaron los datos del servicio");
    }

    const { name, description, duration, price, category, available } = serviceData;

    // uso === undefined para que available: false no se tome como campo faltante
    if (
      name === undefined ||
      description === undefined ||
      duration === undefined ||
      price === undefined ||
      category === undefined ||
      available === undefined
    ) {
      throw errorDeValidacion(
        "Servicio incompleto: son obligatorios name, description, duration, price, category y available"
      );
    }

    this.validarTipos(serviceData);

    const newService = {
      id: this.nextId,
      name,
      description,
      duration,
      price,
      category,
      available,
    };

    this.services.push(newService);
    this.nextId++;

    return newService;
  }

  updateService(id, updatedData) {
    const index = this.services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    // saco el id por si viene en los datos, no se puede modificar
    const { id: idIgnorado, ...datos } = updatedData;

    this.validarTipos(datos);

    this.services[index] = {
      ...this.services[index],
      ...datos,
      id: this.services[index].id,
    };

    return this.services[index];
  }

  deleteService(id) {
    const index = this.services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    const eliminado = this.services.splice(index, 1);

    return eliminado[0];
  }
}

export default ServiceManager;

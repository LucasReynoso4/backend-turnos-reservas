import express from "express";
import ServiceManager from "./managers/ServiceManager.js";

const app = express();

// una sola instancia para todas las peticiones
const manager = new ServiceManager();

app.use(express.json());

// valida que el id de la ruta sea un numero entero positivo
const obtenerId = (sid) => {
  const id = Number(sid);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
};

// GET /api/services  (filtros opcionales: ?category=salud&available=true)
app.get("/api/services", (req, res) => {
  const { category, available } = req.query;

  let services = manager.getServices();

  if (category) {
    services = services.filter((s) => s.category.toLowerCase() === category.toLowerCase());
  }

  if (available !== undefined) {
    // Boolean("false") da true, por eso comparo con los strings
    if (available !== "true" && available !== "false") {
      return res.status(400).json({
        status: "error",
        message: "El filtro available solo puede ser true o false",
      });
    }

    const disponible = available === "true";
    services = services.filter((s) => s.available === disponible);
  }

  res.status(200).json({ status: "success", payload: services });
});

// GET /api/services/:sid
app.get("/api/services/:sid", (req, res) => {
  const id = obtenerId(req.params.sid);

  if (id === null) {
    return res.status(400).json({ status: "error", message: "El id tiene que ser un numero valido" });
  }

  const service = manager.getServiceById(id);

  if (!service) {
    return res.status(404).json({ status: "error", message: "Servicio no encontrado" });
  }

  res.status(200).json({ status: "success", payload: service });
});

// POST /api/services
app.post("/api/services", (req, res) => {
  if (req.body && req.body.id !== undefined) {
    return res.status(400).json({
      status: "error",
      message: "No se debe enviar el id, se genera automaticamente",
    });
  }

  // si los datos estan mal, addService tira un error y lo agarra el middleware de errores
  const nuevo = manager.addService(req.body);

  res.status(201).json({ status: "success", message: "Servicio creado", payload: nuevo });
});

// PUT /api/services/:sid
app.put("/api/services/:sid", (req, res) => {
  const id = obtenerId(req.params.sid);

  if (id === null) {
    return res.status(400).json({ status: "error", message: "El id tiene que ser un numero valido" });
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ status: "error", message: "No se enviaron datos para actualizar" });
  }

  if (req.body.id !== undefined) {
    return res.status(400).json({ status: "error", message: "El id de un servicio no se puede modificar" });
  }

  const actualizado = manager.updateService(id, req.body);

  if (!actualizado) {
    return res.status(404).json({ status: "error", message: "Servicio no encontrado" });
  }

  res.status(200).json({ status: "success", message: "Servicio actualizado", payload: actualizado });
});

// DELETE /api/services/:sid
app.delete("/api/services/:sid", (req, res) => {
  const id = obtenerId(req.params.sid);

  if (id === null) {
    return res.status(400).json({ status: "error", message: "El id tiene que ser un numero valido" });
  }

  const eliminado = manager.deleteService(id);

  if (!eliminado) {
    return res.status(404).json({ status: "error", message: "Servicio no encontrado" });
  }

  res.status(200).json({ status: "success", message: "Servicio eliminado", payload: eliminado });
});

// cualquier otra ruta
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

// middleware de errores
app.use((error, req, res, next) => {
  // body que no es un JSON valido
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ status: "error", message: "El body no tiene un formato JSON valido" });
  }

  const status = error.status || 500;

  if (status === 500) {
    console.error(error);
  }

  res.status(status).json({
    status: "error",
    message: status === 500 ? "Error interno del servidor" : error.message,
  });
});

export default app;

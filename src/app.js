import config from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

// por ahora la app solo junta la configuracion y el manager
// mas adelante aca va a ir express
const app = {
  config,
  ServiceManager,
};

export default app;

import dotenv from "dotenv";

dotenv.config({ quiet: true });

const entornosValidos = ["development", "production", "test"];

const { PORT, NODE_ENV } = process.env;

// chequeo que esten las variables obligatorias
if (!PORT) {
  console.error("Error de configuracion: falta la variable PORT en el archivo .env");
  process.exit(1);
}

if (!NODE_ENV) {
  console.error("Error de configuracion: falta la variable NODE_ENV en el archivo .env");
  process.exit(1);
}

// el puerto tiene que ser un numero
if (isNaN(Number(PORT)) || Number(PORT) <= 0) {
  console.error(`Error de configuracion: PORT tiene que ser un numero valido (se recibio "${PORT}")`);
  process.exit(1);
}

if (!entornosValidos.includes(NODE_ENV)) {
  console.error(
    `Error de configuracion: NODE_ENV tiene que ser uno de estos valores: ${entornosValidos.join(", ")} (se recibio "${NODE_ENV}")`
  );
  process.exit(1);
}

const config = {
  port: Number(PORT),
  nodeEnv: NODE_ENV,
};

export default config;

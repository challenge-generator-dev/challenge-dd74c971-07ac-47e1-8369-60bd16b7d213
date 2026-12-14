import { Server } from 'node:http';
import { Express } from 'express';
import { createApp } from './app';
import { AppEnvironment, loadEnvironment } from './config/environment';

export interface ServerStartupOptions {
  readonly environment?: AppEnvironment;
  readonly app?: Express;
}

/**
 * Carga la configuración e inicia el servidor HTTP sin bloquear el arranque
 * por dependencias externas. La construcción del cliente DynamoDB no abre
 * conexiones ni crea tablas; si el servicio no está disponible, la API queda
 * escuchando y los errores se reportan por petición mediante el adaptador.
 */
export function startServer(options: ServerStartupOptions = {}): Server {
  const environment = options.environment ?? loadEnvironment();
  const app = options.app ?? createApp(environment);

  const server = app.listen(environment.port, () => {
    console.log(
      `[server] ${environment.serviceName} escuchando en ` +
        `http://localhost:${environment.port} (${environment.nodeEnv})`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `[server] El puerto ${environment.port} ya está en uso. ` +
          'Define PORT con otro valor o detén el proceso que lo ocupa.',
      );
    } else {
      console.error('[server] No fue posible iniciar el servidor HTTP', error);
    }

    process.exitCode = 1;
  });

  return server;
}

export function bootstrap(): Server {
  return startServer();
}
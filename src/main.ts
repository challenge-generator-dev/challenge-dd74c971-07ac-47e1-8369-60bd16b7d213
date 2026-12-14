import { startServer } from './server';

/**
 * Punto de entrada del proceso. La composición de dependencias y la apertura
 * del socket viven en server.ts para que las pruebas puedan importar la
 * aplicación sin levantar un servidor real.
 *
 * El arranque no depende de DynamoDB: el cliente AWS se construye sin abrir
 * conexiones y cualquier fallo de red se manifiesta al atender peticiones.
 */
function bootstrap(): void {
  const server = startServer();

  const shutdown = (signal: string): void => {
    console.log(`[server] Señal ${signal} recibida; cerrando conexiones...`);
    server.close((error) => {
      if (error) {
        console.error('[server] Error al cerrar el servidor HTTP', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] Servidor HTTP detenido correctamente.');
      process.exitCode = 0;
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  // Node 22 termina el proceso ante rechazos sin manejar; se registra el
  // motivo para no perder trazabilidad de tareas en segundo plano.
  process.on('unhandledRejection', (reason) => {
    console.error('[server] Promesa rechazada sin manejar', reason);
  });
}

bootstrap();
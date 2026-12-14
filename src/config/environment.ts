const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'products';

export interface DynamoDbEnvironment {
  readonly tableName: string;
  readonly region: string;
  readonly endpoint?: string;
  readonly isLocalEndpoint: boolean;
}

export interface AppEnvironment {
  readonly serviceName: string;
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamodb: DynamoDbEnvironment;
}

function firstNonEmpty(
  source: NodeJS.ProcessEnv,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = source[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

function readPort(source: NodeJS.ProcessEnv): number {
  const rawPort = firstNonEmpty(source, ['PORT']);
  if (!rawPort) {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawPort);
  const isValidPort =
    Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535;

  return isValidPort ? parsedPort : DEFAULT_PORT;
}

function readEndpoint(source: NodeJS.ProcessEnv): string | undefined {
  return firstNonEmpty(source, ['DYNAMODB_ENDPOINT']);
}

/**
 * Construye la configuración sin conectarse a ningún servicio externo.
 * Los valores locales permiten compilar, probar y arrancar el proceso incluso
 * cuando DynamoDB no está disponible; la conexión se valida en el adaptador.
 */
export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): AppEnvironment {
  const nodeEnv = firstNonEmpty(source, ['NODE_ENV']) ?? 'development';
  const port = readPort(source);
  const awsRegion =
    firstNonEmpty(source, ['AWS_REGION', 'AWS_DEFAULT_REGION']) ??
    DEFAULT_AWS_REGION;
  const tableName =
    firstNonEmpty(source, ['DYNAMODB_TABLE_NAME', 'PRODUCTS_TABLE_NAME']) ??
    DEFAULT_TABLE_NAME;
  const endpoint = readEndpoint(source);

  return {
    serviceName: 'product-api',
    nodeEnv,
    port,
    awsRegion,
    dynamodb: {
      tableName,
      region: awsRegion,
      endpoint,
      isLocalEndpoint: endpoint !== undefined,
    },
  };
}

export const environment: AppEnvironment = loadEnvironment();
export const env: AppEnvironment = environment;
export const config: AppEnvironment = environment;

export default environment;
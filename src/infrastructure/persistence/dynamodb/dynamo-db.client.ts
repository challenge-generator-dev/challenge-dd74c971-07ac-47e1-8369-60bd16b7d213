// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  TransactWriteCommand,
  type DeleteCommandInput,
  type GetCommandInput,
  type PutCommandInput,
  type TransactWriteCommandInput,
} from '@aws-sdk/lib-dynamodb';

import * as EnvironmentConfig from '../../../config/environment';
import type {
  DynamoDbClientContract,
  DynamoDeleteInput,
  DynamoGetInput,
  DynamoProductKey,
  DynamoPutInput,
  DynamoTransactWriteInput,
} from './dynamo-product.repository';

const DEFAULT_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'products';
const LOCAL_ACCESS_KEY_ID = 'local';
const LOCAL_SECRET_ACCESS_KEY = 'local';

export interface DynamoDbClientSettings {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
  readonly isLocalEndpoint: boolean;
}

interface AwsCredentials {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken?: string;
}

type EnvironmentRecord = Record<string, unknown>;

function isRecord(value: unknown): value is EnvironmentRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function readBoolean(...values: unknown[]): boolean | undefined {
  for (const value of values) {
    if (typeof value === 'boolean') {
      return value;
    }

    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();

      if (normalized === 'true' || normalized === '1') {
        return true;
      }

      if (normalized === 'false' || normalized === '0') {
        return false;
      }
    }
  }

  return undefined;
}

function isLocalEndpoint(endpoint: string): boolean {
  const normalized = endpoint.trim().toLowerCase();

  try {
    const hostname = new URL(normalized).hostname;

    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname === '[::1]' ||
      hostname === 'host.docker.internal' ||
      hostname === 'dynamodb' ||
      hostname === 'dynamodb-local' ||
      hostname.endsWith('.localhost') ||
      hostname.includes('localstack')
    );
  } catch {
    return (
      normalized.includes('localhost') ||
      normalized.includes('127.0.0.1') ||
      normalized.includes('dynamodb-local') ||
      normalized.includes('localstack')
    );
  }
}

/**
 * Environment puede publicarse como clase, fábrica u objeto de configuración.
 * Se resuelve sin exigir una forma concreta para mantener este adaptador
 * desacoplado de la implementación de src/config/environment.ts.
 */
function invokeEnvironmentFactory(candidate: unknown): unknown {
  if (candidate === null || candidate === undefined) {
    return undefined;
  }

  if (typeof candidate !== 'object' && typeof candidate !== 'function') {
    return undefined;
  }

  const container = candidate as unknown as EnvironmentRecord;
  const factoryNames = ['load', 'from', 'create', 'getInstance', 'getConfig'];

  for (const factoryName of factoryNames) {
    const factory = container[factoryName];

    if (typeof factory !== 'function') {
      continue;
    }

    try {
      const loaded = (
        factory as (source?: NodeJS.ProcessEnv) => unknown
      ).call(candidate, process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // Si una fábrica no aplica, se intenta la siguiente forma de exposición.
    }
  }

  if (typeof candidate === 'function') {
    try {
      const loaded = (
        candidate as (source?: NodeJS.ProcessEnv) => unknown
      )(process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // Una clase con constructor privado no puede invocarse como función.
    }
  }

  if (typeof candidate === 'object') {
    const propertyNames = [
      'current',
      'instance',
      'config',
      'values',
      'environment',
      'settings',
    ];

    for (const propertyName of propertyNames) {
      const property = container[propertyName];

      if (property !== undefined && typeof property !== 'function') {
        return property;
      }
    }

    return candidate;
  }

  return undefined;
}

function loadExportedEnvironment(): unknown {
  const moduleExports = EnvironmentConfig as unknown as EnvironmentRecord;
  const environmentExport = invokeEnvironmentFactory(
    moduleExports.Environment,
  );

  if (environmentExport !== undefined) {
    return environmentExport;
  }

  for (const exportName of [
    'loadEnvironment',
    'createEnvironment',
    'getEnvironment',
  ]) {
    const factory = moduleExports[exportName];

    if (typeof factory !== 'function') {
      continue;
    }

    try {
      const loaded = (
        factory as (source?: NodeJS.ProcessEnv) => unknown
      )(process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // La configuración directa de process.env sigue disponible como respaldo.
    }
  }

  return undefined;
}

function unwrapEnvironment(value: unknown): unknown {
  let current = value;
  const visited = new Set<unknown>();

  while (isRecord(current) && !visited.has(current)) {
    visited.add(current);

    if (
      current.dynamodb !== undefined ||
      current.dynamoDb !== undefined ||
      current.dynamoDB !== undefined
    ) {
      break;
    }

    const nested =
      current.config ?? current.environment ?? current.settings ?? current.app;

    if (!isRecord(nested)) {
      break;
    }

    current = nested;
  }

  return current;
}

function resolveSettings(environment?: unknown): DynamoDbClientSettings {
  const source =
    environment !== undefined ? environment : loadExportedEnvironment();
  const unwrapped = unwrapEnvironment(source);
  const root = isRecord(unwrapped) ? unwrapped : {};
  const nestedCandidate = root.dynamodb ?? root.dynamoDb ?? root.dynamoDB;
  const dynamodb = isRecord(nestedCandidate) ? nestedCandidate : {};

  const nodeEnv =
    readString(root.nodeEnv, process.env.NODE_ENV) ?? 'development';
  const endpoint = readString(
    dynamodb.endpoint,
    root.endpoint,
    process.env.DYNAMODB_ENDPOINT,
    process.env.AWS_ENDPOINT_URL_DYNAMODB,
    process.env.AWS_ENDPOINT_URL,
  );
  const explicitLocal = readBoolean(
    dynamodb.isLocalEndpoint,
    root.isLocalEndpoint,
    process.env.DYNAMODB_LOCAL,
  );
  const isLocal =
    explicitLocal ??
    (endpoint !== undefined &&
      (isLocalEndpoint(endpoint) || nodeEnv === 'local'));
  const region =
    readString(
      dynamodb.region,
      root.awsRegion,
      root.region,
      process.env.AWS_REGION,
      process.env.AWS_DEFAULT_REGION,
    ) ?? DEFAULT_REGION;
  const tableName =
    readString(
      dynamodb.tableName,
      root.tableName,
      process.env.DYNAMODB_TABLE_NAME,
      process.env.PRODUCTS_TABLE_NAME,
    ) ?? DEFAULT_TABLE_NAME;

  return {
    region,
    tableName,
    endpoint,
    isLocalEndpoint: isLocal,
  };
}

function resolveCredentials(
  settings: DynamoDbClientSettings,
): AwsCredentials | undefined {
  const accessKeyId = readString(
    process.env.DYNAMODB_ACCESS_KEY_ID,
    process.env.AWS_ACCESS_KEY_ID,
  );
  const secretAccessKey = readString(
    process.env.DYNAMODB_SECRET_ACCESS_KEY,
    process.env.AWS_SECRET_ACCESS_KEY,
  );
  const sessionToken = readString(
    process.env.DYNAMODB_SESSION_TOKEN,
    process.env.AWS_SESSION_TOKEN,
  );

  if (accessKeyId !== undefined && secretAccessKey !== undefined) {
    return sessionToken !== undefined
      ? { accessKeyId, secretAccessKey, sessionToken }
      : { accessKeyId, secretAccessKey };
  }

  // DynamoDB local exige credenciales sintácticamente válidas, pero no las
  // verifica. En AWS real se omite este bloque y actúa la cadena del SDK.
  if (settings.isLocalEndpoint) {
    return {
      accessKeyId: LOCAL_ACCESS_KEY_ID,
      secretAccessKey: LOCAL_SECRET_ACCESS_KEY,
    };
  }

  return undefined;
}

function createDocumentClient(
  settings: DynamoDbClientSettings,
): DynamoDBDocumentClient {
  const config: DynamoDBClientConfig = {
    region: settings.region,
    maxAttempts: 3,
  };

  if (settings.endpoint !== undefined) {
    config.endpoint = settings.endpoint;
  }

  const credentials = resolveCredentials(settings);

  if (credentials !== undefined) {
    config.credentials = credentials;
  }

  const client = new DynamoDBClient(config);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/**
 * Adaptador de bajo nivel sobre DynamoDBDocumentClient. Es el único lugar del
 * proyecto que ejecuta comandos del SDK de AWS; el repositorio lo consume a
 * través del contrato DynamoDbClientContract.
 */
export class DynamoDbClient implements DynamoDbClientContract {
  readonly settings: DynamoDbClientSettings;
  readonly documentClient: DynamoDBDocumentClient;

  constructor(environment?: unknown) {
    this.settings = resolveSettings(environment);

    // Construir el cliente no abre sockets ni consulta credenciales de forma
    // bloqueante: la aplicación puede arrancar aunque DynamoDB no esté listo.
    this.documentClient = createDocumentClient(this.settings);
  }

  get tableName(): string {
    return this.settings.tableName;
  }

  async get(
    input: DynamoGetInput,
  ): Promise<Record<string, unknown> | undefined> {
    throw new Error('TODO(reto): get');
  }

  async put(input: DynamoPutInput): Promise<void> {
    const commandInput = this.buildPutCommandInput(input);

    // No se captura el error: el repositorio necesita distinguir una condición
    // fallida de una indisponibilidad del servicio.
    await this.documentClient.send(new PutCommand(commandInput));
  }

  async delete(input: DynamoDeleteInput): Promise<void> {
    const commandInput: DeleteCommandInput = {
      TableName: input.tableName,
      Key: this.toKey(input.key) as DeleteCommandInput['Key'],
    };

    if (input.conditionExpression !== undefined) {
      commandInput.ConditionExpression = input.conditionExpression;
    }

    await this.documentClient.send(new DeleteCommand(commandInput));
  }

  async transactWrite(input: DynamoTransactWriteInput): Promise<void> {
    const commandInput = {
      TransactItems: input.items.map(({ put }) => ({
        Put: this.buildPutCommandInput(put),
      })),
    } as unknown as TransactWriteCommandInput;

    await this.documentClient.send(new TransactWriteCommand(commandInput));
  }

  private toKey(key: DynamoProductKey): Record<string, string> {
    return {
      PK: key.PK,
      SK: key.SK,
    };
  }

  private buildPutCommandInput(input: DynamoPutInput): PutCommandInput {
    const commandInput: PutCommandInput = {
      TableName: input.tableName,
      Item: input.item as PutCommandInput['Item'],
    };

    if (input.conditionExpression !== undefined) {
      commandInput.ConditionExpression = input.conditionExpression;
    }

    if (input.expressionAttributeValues !== undefined) {
      commandInput.ExpressionAttributeValues =
        input.expressionAttributeValues as PutCommandInput['ExpressionAttributeValues'];
    }

    return commandInput;
  }
}

export function createDynamoDbClient(environment?: unknown): DynamoDbClient {
  return new DynamoDbClient(environment);
}

export default DynamoDbClient;
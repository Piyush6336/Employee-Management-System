import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;
const sslQueryParameters = ["ssl", "sslmode", "sslcert", "sslkey", "sslrootcert"];

const connectionStringWithoutSslOptions = (connectionString) => {
  const url = new URL(connectionString);
  sslQueryParameters.forEach((parameter) => url.searchParams.delete(parameter));
  return url.toString();
};

const externalSslOptions = () => {
  const certificateAuthority = process.env.DB_SSL_CA?.replace(/\\n/g, "\n");
  if (!certificateAuthority) {
    throw new Error(
      "DB_SSL_CA is required when DB_SSL_MODE is verify-full. Provide the PostgreSQL server CA certificate.",
    );
  }

  return { rejectUnauthorized: true, ca: certificateAuthority };
};

const databaseConfig = () => {
  if (!process.env.DATABASE_URL) {
    return {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };
  }

  const sslMode = process.env.DB_SSL_MODE;
  if (!sslMode) {
    throw new Error(
      "DB_SSL_MODE is required with DATABASE_URL. Use disable for Render Internal Database URL or verify-full for external PostgreSQL.",
    );
  }

  const config = {
    connectionString: connectionStringWithoutSslOptions(process.env.DATABASE_URL),
  };

  if (sslMode === "disable") return config;
  if (sslMode === "verify-full") {
    return { ...config, ssl: externalSslOptions() };
  }

  throw new Error("DB_SSL_MODE must be either disable or verify-full");
};

export const pool = new Pool(databaseConfig());

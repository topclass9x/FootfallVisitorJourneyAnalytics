import snowflake from "snowflake-sdk";

const connectionPool = snowflake.createPool(
  {
    account: process.env.SNOWFLAKE_ACCOUNT || "SFSEAPAC-IJZ_AWS1",
    username: process.env.SNOWFLAKE_USER || "jzaw",
    authenticator: "EXTERNALBROWSER",
    database: "MUSEUM_VA_DEMO",
    schema: "PUBLIC",
    warehouse: "MUSEUM_VA_WH",
  },
  { max: 5, min: 0 }
);

export async function query<T = Record<string, unknown>>(
  sql: string
): Promise<T[]> {
  return new Promise((resolve, reject) => {
    connectionPool.use(async (conn) => {
      return new Promise<T[]>((res, rej) => {
        conn.execute({
          sqlText: sql,
          complete: (err, _stmt, rows) => {
            if (err) rej(err);
            else res((rows || []) as T[]);
          },
        });
      });
    }).then(resolve).catch(reject);
  });
}

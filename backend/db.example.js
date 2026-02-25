import { Pool } from "pg";

const pool = new Pool({
  user: "",
  password: "",
  host: "",
  port: 5432,
  database: "",
});

export default pool;

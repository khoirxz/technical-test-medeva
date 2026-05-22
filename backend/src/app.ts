import dotenv from "dotenv";

dotenv.config();

import express from "express";
import cors from "cors";
import routes from "./routes";
import { handleError } from "./middlewares/handleError";

const app = express();

app.use(cors());
app.use(express.json());

app.use(routes);
app.use(handleError);

export default app;

import express from "express";
import cors from "cors";
import { config } from "./config/environment";
import weatherRoutes from "./routes/weatherRoutes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());
app.use(weatherRoutes);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

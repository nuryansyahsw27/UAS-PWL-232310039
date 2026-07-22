import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/database";
import authRoutes
from "./modules/auth/routes/auth.routes";
import {
 authMiddleware
}
from "./middlewares/auth.middleware";
import serverRoutes
from "./modules/server/routes/server.routes";
import { startCollector }
from "./modules/metrics/collector";
import metricsRoutes
from "./modules/metrics/routes/metrics.routes";
import predictionRoutes
from "./modules/prediction/routes/prediction.routes";
import notificationRoutes
from "./modules/notification/routes/notification.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  "/auth",
  authRoutes
);
app.use(
  "/servers",
  serverRoutes
);
app.use(
  "/metrics",
  metricsRoutes
);

app.use(
  "/prediction",
  predictionRoutes
);

app.use(
  "/notifications",
  notificationRoutes
);

app.get("/", async (req, res) => {

  const result = await pool.query(
    "SELECT NOW()"
  );

  res.json({
    message: "Smart IT Incident Prediction API",
    databaseTime: result.rows[0]
  });

});

app.get(
 "/profile",
 authMiddleware,
 (req,res)=>{

  res.json({
   message:
   "Protected Route"
  });

 });

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
    startCollector();
});
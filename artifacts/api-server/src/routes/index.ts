import { Router, type IRouter } from "express";
import healthRouter from "./health";
import hospitalsRouter from "./hospitals";
import guidesRouter from "./guides";

const router: IRouter = Router();

router.use(healthRouter);
router.use(hospitalsRouter);
router.use(guidesRouter);

export default router;

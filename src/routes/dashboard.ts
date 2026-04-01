import { Router } from "express";
import { getRecords } from "../data/store";
import { allowRoles } from "../middleware/authorize";
import { buildDashboardSummary, buildMonthlyTrend } from "../services/dashboardService";

const router = Router();

router.get("/summary", allowRoles(["Viewer", "Analyst", "Admin"]), async (_req, res) => {
  const records = await getRecords();
  const summary = buildDashboardSummary(records);
  res.json({ data: summary });
});

router.get("/trends/monthly", allowRoles(["Viewer", "Analyst", "Admin"]), async (_req, res) => {
  const records = await getRecords();
  const trend = buildMonthlyTrend(records);
  res.json({ data: trend });
});

export default router;

import express from "express";
import { checkRole } from "../middleware/roleMiddleware.js";
import {
  getOpdSchedules,
  createOpdSchedule,
  updateOpdSchedule,
  deleteOpdSchedule,
  getOpdHolidays,
  createOpdHoliday,
  updateOpdHoliday,
  deleteOpdHoliday,
} from "../controllers/opdController.js";

const router = express.Router();

router.get("/schedules", checkRole(["doctor", "admin"]), getOpdSchedules);
router.post("/schedules", checkRole(["doctor", "admin"]), createOpdSchedule);
router.put("/schedules/:id", checkRole(["doctor", "admin"]), updateOpdSchedule);
router.delete("/schedules/:id", checkRole(["doctor", "admin"]), deleteOpdSchedule);
router.get("/holidays", checkRole(["doctor", "admin"]), getOpdHolidays);
router.post("/holidays", checkRole(["doctor", "admin"]), createOpdHoliday);
router.put("/holidays/:id", checkRole(["doctor", "admin"]), updateOpdHoliday);
router.delete("/holidays/:id", checkRole(["doctor", "admin"]), deleteOpdHoliday);

export default router;


import express from "express";
import * as studentController from "../controllers/student.controller";

const router = express.Router();

router.get("/:id",studentController.getStudentById);

router.get("/:id/sessions/:sessionId", studentController.getSessionById);

router.get("/:id/sessions", studentController.getStudentSessions);

router.get("/:id/achievements", studentController.getStudentAchievements); 

router.get("/:id/stats", studentController.getStudentStats);

router.post("/:id/sessions", studentController.createSession);


export default router;

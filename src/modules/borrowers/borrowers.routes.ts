import { Router } from "express";
import * as controller from "./borrowers.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createBorrowerSchema, updateBorrowerSchema } from "./borrowers.schema";

const router = Router();

// Borrowers endpoints
// POST / - create a borrower
// GET / - list borrowers
// GET /:id - get borrower by id
// PATCH /:id - update borrower details
// DELETE /:id - delete borrower
router.post("/", validate(createBorrowerSchema), controller.createBorrower);
router.get("/", controller.getBorrowers);
router.get("/:id", controller.getBorrowerById);
router.patch("/:id", validate(updateBorrowerSchema), controller.updateBorrower);
router.delete("/:id", controller.deleteBorrower);

export default router;

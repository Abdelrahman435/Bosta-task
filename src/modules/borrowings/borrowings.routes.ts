import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as controller from "./borrowings.controller";
import { validate } from "../../middlewares/validate.middleware";
import { checkoutSchema, returnSchema } from "./borrowings.schema";

const router = Router();

const checkoutLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many checkout requests, please try later.",
});

const returnLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: "Too many return requests, please try later.",
});

// Borrowings endpoints
// POST /checkout - borrower checks out a book (decrement available quantity, create borrowing record)
// POST /return - borrower returns a book (increment available quantity, close borrowing record)
router.post(
  "/checkout",
  checkoutLimiter,
  validate(checkoutSchema),
  controller.checkoutBook,
);
router.post(
  "/return",
  returnLimiter,
  validate(returnSchema),
  controller.returnBook,
);

// GET /borrower/:borrowerId - list currently borrowed books for a borrower
router.get("/borrower/:borrowerId", controller.getBorrowedBooksByBorrower);

// GET /overdue - return overdue borrowings
// GET /overdue/export - export overdue borrowings as CSV
router.get("/overdue", controller.getOverdueBorrowings);
router.get("/overdue/export", controller.getOverdueBorrowingsCsv);

// GET /period - report borrowings within date range
// GET /period/export - export period report as CSV
router.get("/period", controller.getBorrowingsByPeriod);
router.get("/period/export", controller.getBorrowingsByPeriodCsv);

export default router;

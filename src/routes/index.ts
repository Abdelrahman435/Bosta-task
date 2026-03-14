import { Router } from "express";
import booksRoutes from "../modules/books/books.routes";
import borrowersRoutes from "../modules/borrowers/borrowers.routes";
import borrowingsRoutes from "../modules/borrowings/borrowings.routes";

const router = Router();

router.use("/books", booksRoutes);
router.use("/borrowers", borrowersRoutes);
router.use("/borrowings", borrowingsRoutes);

export default router;

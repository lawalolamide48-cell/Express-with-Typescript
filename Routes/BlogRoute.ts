import express, {Router} from "express"
const router = express.Router();
import { createBlog } from "../Controllers/BlogControllers"

//define routes for URL Paths and Handlers
router.post("/createBlog", createBlog);
router.get("/getAllBlogs", getAllBlogs);


export default router;
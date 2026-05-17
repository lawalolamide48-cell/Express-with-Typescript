//USING DATABASE FOR CRUD OPERATIONS
//CRUD OPERATIONS
//C -Creating resources
//R -Reading resources
//U -Updating resources
//D -Deleting resources


import { Blog } from "../Models/Blog"
import { Request, Response } from "express";

//Create A Blog
//Create()

export const createBlog = async (req: Request, res: Response) => {
    console.log("Incoming Blog Creation Request");

    const { author, name, description } = req.body;
    console.log(req.body);

    if (!name || !description) {
        res.status(400).json({ success: false, message: "Provide all form details" });
    }

    //if all details check out, go ahead and create the blog
    try {
        const NewBlog = await Blog.create({ author, name, description });
        res.status(201).json({ success: true, blog : NewBlog });
        console.log(NewBlog);
    } catch (error: any) {
        res.status(404).json({ error: error.message });
    }
}

//READ ALL RESOURCES find()
//READ ALL BLOGS
const getAllBlogs = async (req: Request, res: Response) => {
console.log("Incoming Request to Get All Blogs");
try {

    const allBlogs = await Blog.find({}).sort("-createdAt");
    res.status(200).json({ success: true, numberOfBlogs: allBlogs.length, blogs: allBlogs });
    console.log(allBlogs);
} catch (error: any) {
    console.log(error);
    res.status(500).json({ 
        error: error.message });
}
}

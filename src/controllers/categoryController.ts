import { Request, Response } from "express";
import * as categoryService from "../services/categoryService";

export async function getAll(req: Request, res: Response) {
    try {
        const data = await categoryService.getAllCategories();
        res.json({ data });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function getById(req: Request, res: Response) {
    try {
        const id = parseInt(String(req.params.id));
        const data = await categoryService.getCategoryById(id);
        if (!data) return res.status(404).json({ message: "Category not found" });
        res.json({ data });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function create(req: Request, res: Response) {
    try {
        const data = await categoryService.createCategory(req.body);
        res.status(201).json({ message: "Category created", data });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
}

export async function update(req: Request, res: Response) {
    try {
        const id = parseInt(String(req.params.id));
        const data = await categoryService.updateCategory(id, req.body);
        if (!data) return res.status(404).json({ message: "Category not found" });
        res.json({ message: "Category updated", data });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
}

export async function remove(req: Request, res: Response) {
    try {
        const id = parseInt(String(req.params.id));
        const data = await categoryService.deleteCategory(id);
        if (!data) return res.status(404).json({ message: "Category not found" });
        res.json({ message: "Category deleted", data });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

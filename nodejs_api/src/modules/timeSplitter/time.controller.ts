import type { Request, Response } from "express";
import { getTimelineData, createEvents } from "./time.service";

const toCamelCase = (obj: any): any => {
    if (Array.isArray(obj)) return obj.map(v => toCamelCase(v));
    if (obj !== null && obj.constructor === Object) {
        return Object.keys(obj).reduce((result, key) => {
            const camelKey = key.charAt(0).toLowerCase() + key.slice(1);
            result[camelKey] = toCamelCase(obj[key]);
            return result;
        }, {} as any);
    }
    return obj;
};

const toPascalCase = (obj: any): any => {
    if (Array.isArray(obj)) return obj.map(v => toPascalCase(v));
    if (obj !== null && obj.constructor === Object) {
        return Object.keys(obj).reduce((result, key) => {
            const pascalKey = key.charAt(0).toUpperCase() + key.slice(1);
            result[pascalKey] = toPascalCase(obj[key]);
            return result;
        }, {} as any);
    }
    return obj;
};

export const getData = async (req: Request, res: Response) => {
    try {
        const data = await getTimelineData();
        // Frontend için camelCase'e dönüştür
        res.status(200).json(toCamelCase(data));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Sunucu hatası" });
    }
};

export const addUretim = async (req: Request, res: Response) => {
    try {
        const result = await createEvents(toPascalCase(req.body));
        res.status(201).json(toCamelCase(result));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Sunucu hatası" });
    }
};

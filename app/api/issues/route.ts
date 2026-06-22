'use server';

import { NextRequest, NextResponse } from "next/server";
import {z} from "zod";
import prisma from "@/prisma/lib/client";

const issueSchema= z.object({
    title: z.string().min(5,'Title must be at least 5 characters long').max(100,'Title must be at most 100 characters long'),
    description: z.string().max(255,'Description must be at most 255 characters long').optional()
})

export async function POST(req: NextRequest){
 const body = await req.json();
 const validatedData = issueSchema.safeParse(body);

 if(!validatedData.success){
    return new NextResponse(JSON.stringify({errors:validatedData.error.format()}),{status:400})
 }

 const issue = await prisma.issue.create({
    data:{...validatedData.data}
 })

 return new NextResponse(JSON.stringify(issue),{status:201})
}
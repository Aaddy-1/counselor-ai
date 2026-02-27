"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const CreateStudentSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  counselorId: z.string(),
});

export async function createStudent(data: z.infer<typeof CreateStudentSchema>) {
  try {
    const student = await db.student.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        counselorId: data.counselorId,
      },
    });

    revalidatePath("/dashboard/students");
    return { success: true, data: student };
  } catch (error) {
    return { success: false, error: "Failed to create student." };
  }
}
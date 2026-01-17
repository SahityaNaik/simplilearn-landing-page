"use server";

import Airtable from "airtable";
import { z } from "zod";

const FormSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export type FormState = {
  message: string;
  errors?: {
    email?: string[];
  };
  success?: boolean;
};

export async function submitRSVP(prevState: FormState, formData: FormData) {
  const email = formData.get("email") as string;

  // Validate email
  const validatedFields = FormSchema.safeParse({ email });

  if (!validatedFields.success) {
    return {
      message: "Please fix the errors below.",
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Initialize Airtable
  if (!process.env.AIRTABLE_PAT || !process.env.AIRTABLE_BASE_ID) {
    console.error("Missing Airtable credentials");
    return {
      message: "Server configuration error. Please contact support.",
      success: false,
    };
  }

  const base = new Airtable({ apiKey: process.env.AIRTABLE_PAT }).base(
    process.env.AIRTABLE_BASE_ID,
  );

  try {
    // Create record in "RSVPs" table
    await base("RSVPs").create([
      {
        fields: {
          Email: email,
          // Extract Name from email alias as fallback if needed, or leave empty
          Name: email.split("@")[0],
          Status: "Pending",
        },
      },
    ]);

    return {
      message: "Thank you! Your spot has been reserved.",
      success: true,
    };
  } catch (error) {
    console.error("Airtable Error:", error);
    return {
      message: "Something went wrong. Please try again.",
      success: false,
    };
  }
}

"use server";

import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { userProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { logger } from "@/lib/logger";

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
});

export async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

export async function signIn(email: string, password: string) {
  const parsed = signInSchema.safeParse({ email, password });

  if (!parsed.success) {
    return { error: { message: parsed.error.issues[0]?.message } };
  }

  try {
    const result = await auth.api.signInEmail({
      body: parsed.data,
      headers: await headers(),
    });

    if (result.data?.user) {
      // Sync user profile
      await db
        .insert(userProfiles)
        .values({
          id: result.data.user.id,
          email: result.data.user.email,
          name: result.data.user.name || null,
          image: result.data.user.image || null,
        })
        .onConflictDoUpdate({
          target: userProfiles.id,
          set: {
            email: result.data.user.email,
            name: result.data.user.name || null,
            image: result.data.user.image || null,
            updatedAt: new Date(),
          },
        });
    }

    return result;
  } catch (error) {
    logger.error("Failed to sign in", error);
    return { error: { message: "Unable to sign in right now. Please try again." } };
  }
}

export async function signUp(email: string, password: string, name?: string) {
  const parsed = signUpSchema.safeParse({ email, password, name });

  if (!parsed.success) {
    return { error: { message: parsed.error.issues[0]?.message } };
  }

  try {
    const result = await auth.api.signUpEmail({
      body: parsed.data,
      headers: await headers(),
    });

    if (result.data?.user) {
      // Create user profile
      await db.insert(userProfiles).values({
        id: result.data.user.id,
        email: result.data.user.email,
        name: result.data.user.name || null,
        image: result.data.user.image || null,
      });
    }

    return result;
  } catch (error) {
    logger.error("Failed to sign up", error);
    return {
      error: { message: "Unable to create account right now. Please try again." },
    };
  }
}

export async function signOut() {
  return await auth.api.signOut({
    headers: await headers(),
  });
}

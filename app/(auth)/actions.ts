"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  console.log("🔹 LOGIN Attempt Started..."); // Debug Log
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("❌ Login Failed:", error.message); // <--- LOOK FOR THIS IN TERMINAL
    return { error: error.message };
  }

  console.log("✅ Login Successful!");
  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData: FormData) {
  console.log("🔹 SIGNUP Attempt Started..."); // Debug Log
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  console.log("👉 Trying to create user:", email);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error("❌ Sign Up Failed:", error.message); // <--- LOOK FOR THIS IN TERMINAL
    return { error: error.message };
  }

  if (data.user) {
    console.log("✅ User Created Successfully:", data.user.id);
  } else {
    console.log("⚠️ Request worked, but no user returned. Check Email Confirmation settings.");
  }

  revalidatePath("/", "layout");
  redirect("/");
}
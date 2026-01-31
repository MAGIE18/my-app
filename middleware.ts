import { type NextRequest } from "next/server";
// Notice the updated import filename below
import { updateSession } from "@/lib/supabase/auth-middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
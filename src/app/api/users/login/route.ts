import { loginUserController } from "@/server/contollers/user.controller";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return loginUserController(request);
}

import { registerUserController } from "@/server/contollers/user.controller";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return registerUserController(request);
}



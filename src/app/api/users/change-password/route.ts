import { changePasswordController } from "@/server/contollers/user.controller";

export const runtime = "nodejs";

export async function PATCH(request: Request) {
  return changePasswordController(request);
}
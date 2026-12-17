import { updateProfileController } from "@/server/contollers/user.controller";

export const runtime = "nodejs";

export async function PATCH(request: Request) {
  return updateProfileController(request);
}
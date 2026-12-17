
import { getCurrentUser } from "@/server/utils/auth-helper";
import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Unauthorized", 401);
    }

    return successResponse(
      "User profile retrieved successfully",
      user
    );
  } catch (error) {
    console.error("Get profile error:", error);

    return errorResponse(
      "Failed to retrieve user profile",
      500
    );
  }
}


import { isAPIError } from "better-auth/api";

import { registerUser, loginUser, logoutUser, updateUserProfile, changeUserPassword } from "@/server/services/user.service";
import { registerUserSchema, loginUserSchema, updateProfileSchema, changePasswordSchema } from "@/server/validators/user.validator";

import {
  successResponse,
  errorResponse,
} from "@/server/utils/api-response";

export async function registerUserController(request: Request) {
  try {
    // Validate the request origin because direct Better Auth
    // server API calls do not run its normal origin checks.
    const origin = request.headers.get("origin");
    const authUrl = process.env.BETTER_AUTH_URL;

    if (!origin || !authUrl) {
      return errorResponse("Invalid request origin.", 403);
    }

    if (new URL(origin).origin !== new URL(authUrl).origin) {
      return errorResponse("Untrusted request origin.", 403);
    }

    // Parse request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    // Validate registration data
    const validation = registerUserSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    // Execute registration
    const result = await registerUser(
      validation.data,
      request.headers
    );

    // Build response
    const response = successResponse(
      "Account created successfully.",
      result.user,
      201
    );

    // Forward Better Auth session cookies
    for (const cookie of result.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }

    return response;

  } catch (error) {
    if (isAPIError(error)) {
      return errorResponse(
        error.message,
        error.statusCode
      );
    }

    console.error("User registration error:", error);

    return errorResponse(
      "Something went wrong during registration.",
      500
    );
  }
}

export async function loginUserController(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const authUrl = process.env.BETTER_AUTH_URL;

    if (!origin || !authUrl) {
      return errorResponse("Invalid request origin.", 403);
    }

    if (new URL(origin).origin !== new URL(authUrl).origin) {
      return errorResponse("Untrusted request origin.", 403);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    const validation = loginUserSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    const result = await loginUser(validation.data, request.headers);

    const response = successResponse(
      "Login successful.",
      result.user
    );

    for (const cookie of result.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }

    return response;

  } catch (error) {
    if (isAPIError(error)) {
      return errorResponse(error.message, error.statusCode);
    }

    console.error("User login error:", error);

    return errorResponse("Something went wrong during login.", 500);
  }
}

export async function logoutUserController(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const authUrl = process.env.BETTER_AUTH_URL;

    if (!origin || !authUrl) {
      return errorResponse("Invalid request origin.", 403);
    }

    if (new URL(origin).origin !== new URL(authUrl).origin) {
      return errorResponse("Untrusted request origin.", 403);
    }

    const result = await logoutUser(request.headers);

    const response = successResponse(
      "Logout successful.",
      { success: result.success }
    );

    for (const cookie of result.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }

    return response;
  } catch (error) {
    console.error("User logout error:", error);

    return errorResponse("Something went wrong during logout.", 500);
  }
}

export async function updateProfileController(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const authUrl = process.env.BETTER_AUTH_URL;

    if (!origin || !authUrl) {
      return errorResponse("Invalid request origin.", 403);
    }

    if (new URL(origin).origin !== new URL(authUrl).origin) {
      return errorResponse("Untrusted request origin.", 403);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    const validation = updateProfileSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    const user = await updateUserProfile(
      validation.data,
      request.headers
    );

    return successResponse(
      "Profile updated successfully.",
      user
    );

  } catch (error) {
    if (isAPIError(error)) {
      return errorResponse(error.message, error.statusCode);
    }

    console.error("Update profile error:", error);

    return errorResponse("Failed to update profile.", 500);
  }
}

export async function changePasswordController(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const authUrl = process.env.BETTER_AUTH_URL;

    if (!origin || !authUrl) {
      return errorResponse("Invalid request origin.", 403);
    }

    if (new URL(origin).origin !== new URL(authUrl).origin) {
      return errorResponse("Untrusted request origin.", 403);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON request body.", 400);
    }

    const validation = changePasswordSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "Validation failed.",
        422,
        validation.error.issues
      );
    }

    await changeUserPassword(
      validation.data,
      request.headers
    );

    return successResponse(
      "Password changed successfully.",
      null
    );

  } catch (error) {
    if (isAPIError(error)) {
      return errorResponse(error.message, error.statusCode);
    }

    console.error("Change password error:", error);

    return errorResponse(
      "Failed to change password.",
      500
    );
  }
}
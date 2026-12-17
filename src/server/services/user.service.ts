
import { auth } from "@/lib/auth";
import type { RegisterUserInput, LoginUserInput, UpdateProfileInput, ChangePasswordInput } from "@/server/validators/user.validator";

export async function registerUser(
  data: RegisterUserInput,
  requestHeaders: Headers
) {
  const result = await auth.api.signUpEmail({
    returnHeaders: true,

    headers: requestHeaders,

    body: {
      name: data.name,
      email: data.email,
      password: data.password,
    },
  });

  return {
    headers: result.headers,

    user: {
      id: result.response.user.id,
      name: result.response.user.name,
      email: result.response.user.email,
      emailVerified: result.response.user.emailVerified,
      image: result.response.user.image,
      createdAt: result.response.user.createdAt,
    },
  };
}

export async function loginUser(
  data: LoginUserInput,
  requestHeaders: Headers
) {
  const result = await auth.api.signInEmail({
    returnHeaders: true,
    headers: requestHeaders,
    body: {
      email: data.email,
      password: data.password,
    },
  });

  return {
    headers: result.headers,
    user: {
      id: result.response.user.id,
      name: result.response.user.name,
      email: result.response.user.email,
      emailVerified: result.response.user.emailVerified,
      image: result.response.user.image,
    },
  };
}

export async function logoutUser(requestHeaders: Headers) {
  const result = await auth.api.signOut({
    headers: requestHeaders,
    returnHeaders: true,
  });

  return {
    headers: result.headers,
    success: result.response.success,
  };
}

export async function updateUserProfile(
  data: UpdateProfileInput,
  requestHeaders: Headers
) {
  await auth.api.updateUser({
    headers: requestHeaders,
    body: data,
  });

  // Retrieve the updated authenticated user
  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  if (!session?.user) {
    throw new Error("Unable to retrieve updated user profile.");
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    image: session.user.image,
    emailVerified: session.user.emailVerified,
  };
}

export async function changeUserPassword(
  data: ChangePasswordInput,
  requestHeaders: Headers
) {
  const result = await auth.api.changePassword({
    headers: requestHeaders,
    body: {
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
      revokeOtherSessions: true,
    },
  });

  return result;
}
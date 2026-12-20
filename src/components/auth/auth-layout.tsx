import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-[#FAF8F5] lg:grid lg:grid-cols-2">

      {/* Left Side - Branding */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#29234D] p-12 text-white lg:flex lg:flex-col lg:justify-between">

        <div>
          <div className="flex items-center gap-3">
            <span className="text-4xl">📖</span>

            <div>
              <h1 className="text-2xl font-bold">
                ReadSpace
              </h1>

              <p className="text-sm text-purple-200">
                Read. Learn. Grow.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-8 text-8xl">
            📚
          </div>

          <h2 className="text-5xl font-bold leading-tight">
            Every book opens
            <br />
            a new world.
          </h2>

          <p className="mt-6 text-lg leading-8 text-purple-200">
            Keep track of your reading journey,
            capture valuable lessons, and build
            a library of knowledge that grows
            with you.
          </p>
        </div>

        <div className="relative z-10 text-sm text-purple-300">
          © 2026 ReadSpace. Read. Learn. Grow.
        </div>

        {/* Decorative background */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      </section>

      {/* Right Side - Authentication Form */}
      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">

          {/* Mobile branding */}
          <div className="mb-10 text-center lg:hidden">
            <div className="text-4xl">📖</div>

            <h1 className="mt-2 text-2xl font-bold text-[#29234D]">
              ReadSpace
            </h1>

            <p className="text-sm text-gray-500">
              Read. Learn. Grow.
            </p>
          </div>

          {children}

        </div>

      </section>
    </main>
  );
}
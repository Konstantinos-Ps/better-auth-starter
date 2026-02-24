import Image from "next/image";
import Link from "next/link";
import { getSEOTags } from "@/lib/seo";
import { config } from "@/config";
import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";

export const metadata = getSEOTags({
  title: `Forgot Password | ${config.appName}`,
  canonicalUrlRelative: "/forgot-password",
});

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link
          className="flex items-center gap-2 self-center font-medium"
          href="/"
        >
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Image
              alt="Better Auth Starter Logo"
              height={50}
              priority
              src={"/better-auth-starter.png"}
              width={50}
            />
          </div>
          Better Auth Starter
        </Link>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}

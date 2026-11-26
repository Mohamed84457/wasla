
import VerifyEmailClient from "./VerifyEmailClient";

interface Props {
  searchParams: Promise<{
    email?: string | string[];
  }>;
}

export default async function VerifyEmailContent({
  searchParams,
}: Props) {
  const params = await searchParams;

  const email = Array.isArray(params.email)
    ? params.email[0]
    : params.email;

  if (!email) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-secondary-text">
          Email address is missing. Please register again.
        </p>
      </main>
    );
  }

  return <VerifyEmailClient email={email} />;
}

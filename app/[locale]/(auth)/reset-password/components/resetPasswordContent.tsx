// making this page to be server page to get params

import ResetPasswordClient from "./resetPasswordClient";

interface Props {
  searchParams: Promise<{
    email?: string | string[];
  }>;
}

const ResetPasswordContent = async ({ searchParams }: Props) => {
  const params = await searchParams;

  const email = Array.isArray(params.email) ? params.email[0] : params.email;

  if (!email) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-secondary-text">
          something went wrong , please try again later.
        </p>
      </main>
    );
  }

  return <ResetPasswordClient email={email} />;
};

export default ResetPasswordContent;

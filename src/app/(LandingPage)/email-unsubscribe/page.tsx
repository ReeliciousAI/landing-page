import sql from "@/db/supabase";
import Header from "../_components/header";
import Footer from "../_components/footer";

export default async function EmailUnsubsrcibePage({
  searchParams,
}: {
  searchParams: Promise<{ email: string }>;
}) {
  const { email } = await searchParams;

  try {
    const query = await sql`
        DELETE FROM "public"."Interests"
        WHERE email = ${email};
    `;
  } catch {}

  return (
    <div className="flex flex-col h-full w-full">
      <Header />
      <div className="flex-grow flex flex-col justify-center items-center px-4 py-12">
        <div className="max-w-md w-full bg-sidebar p-8 rounded-lg shadow-md text-center">
          <svg
            className="mx-auto h-12 w-12 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h2 className="mt-4 text-2xl font-bold text-gray-100">
            You&apos;re Unsubscribed
          </h2>
          <p className="mt-2 text-gray-300">
            You&apos;ve been successfully unsubscribed from our emails. We&apos;re sorry
            to see you go!
          </p>
          <div className="mt-6">
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Return to homepage
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

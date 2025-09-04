import Head from "next/head";

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms & Conditions - Statly</title>
        <meta
          name="description"
          content="Read the terms and conditions for using Statly's global market dashboard."
        />
        <meta property="og:title" content="Terms & Conditions - Statly" />
        <meta
          property="og:description"
          content="By using Statly, you agree to our terms and conditions."
        />
        <meta property="og:url" content="https://statly.in/terms" />
        <meta property="og:type" content="website" />
      </Head>

      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>
        <p className="mb-4">
          By accessing and using <strong>Statly</strong>, you agree to the
          following terms and conditions.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Use of Content</h2>
        <p className="mb-4">
          The information provided on Statly is for informational and
          educational purposes only. It should not be used for actual trading or
          investment decisions.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">User Responsibilities</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>
            You agree not to misuse the website or attempt unauthorized access.
          </li>
          <li>
            You are responsible for your own investment or financial decisions.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">Limitation of Liability</h2>
        <p className="mb-4">
          Statly is not responsible for any loss, damage, or financial decisions
          made based on the information displayed on our site.
        </p>

        <p className="mt-6">
          These terms are subject to change at any time without prior notice.
        </p>
      </main>
    </>
  );
}
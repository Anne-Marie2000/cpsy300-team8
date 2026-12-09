// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
        Ziya Mahesaniya, Anne-Marie Dorscht, Sagal Mohamed
      </p>

      <p>
        This site is run by Team 8 Ziya Mahesaniya, Anne-Marie Dorscht, Sagal Mohamed a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA . PIPA would apply because it covers how private-sector organizations in Alberta collect, use and disclose personal information. PIPEDA would also apply because information crosses provincial and national borders, since reviews are stored in the United States and sign-in is handled by GitHub.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>When you sign in and send a review, the site keeps your GitHub name, the rating, your comment, the recipe, the time, and the sentiment and key phrases worked out from your comment. Your GitHub name also appears in the application logs (Application Insights). A sign-in cookie is stored in your browser. We keep nothing more.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>Your GitHub name is shown so readers know who wrote a review. The rating and comment are shown so other visitors can see what you thought. The recipe and time place the review. The sentiment and key phrases summarize the comment on the dashboard. The name in the logs helps us find and fix errors. The sign-in cookie keeps you signed in while you write a review.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>Anyone who opens the dashboard can see the GitHub name, rating, comment, sentiment and key phrases of every review. Reviews are stored in Azure Cosmos DB in the Central US region, so they are stored outside Canada. Each comment is sent to Azure AI Language (Microsoft) in a Canadian region to work out its mood. GitHub, a US company, handles the sign-in. The logs are kept in Canada Central, in a log workspace that is outside our project resource group.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>Reviews are kept until the project is taken down at the end of the term. Log lines that contain your GitHub name are kept for 30 days and then deleted automatically. Taking the project down does not delete them earlier.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>To see or delete your review, or to ask a privacy question, contact Anne-Marie Dorscht at anne-marie.dorscht@edu.sait.ca.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>If review data were leaked, Anne-Marie Dorscht would remove the access straight away and tell the team and our instructor the same day. We would then tell the people affected within 3 days, by a notice on this site, saying what was exposed and what we did about it.</p>
      </section>
    </main>
  );
}

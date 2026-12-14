import { PublicHeader } from "@/components/PublicHeader";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = params.next === "placement" || params.next === "trial" ? params.next : "";
  return (
    <>
      <PublicHeader />
      <main className="auth-main">
        <h1>Create the parent account</h1>
        <p className="lede">
          {next === "placement"
            ? "This login is yours. Next you add your child, then start the free placement check."
            : next === "trial"
              ? "This login is yours. The 14-day trial starts here. No card is collected in this build."
              : "This login is yours. You will add each child as a profile with a nickname and grade only."}
        </p>
        {params.error && <p className="note mt-4">{params.error}</p>}
        <form className="card grid gap-4" method="post" action="/api/auth/register">
          {next ? <input type="hidden" name="next" value={next} /> : null}
          <label className="field">
            <span>Your name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" autoComplete="new-password" minLength={8} required />
          </label>
          <button className="btn" type="submit">Create account</button>
        </form>
      </main>
    </>
  );
}

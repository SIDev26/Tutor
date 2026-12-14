import { PublicHeader } from "@/components/PublicHeader";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <PublicHeader />
      <main className="auth-main">
        <h1>Parent sign in</h1>
        <p className="lede">Children do not have passwords. You start their session, then unlock the device when they are done. Judges can also try the example with no account.</p>
        {params.error && <p className="note mt-4">{params.error}</p>}
        <form className="card grid gap-4" method="post" action="/api/auth/login">
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="btn" type="submit">Sign in</button>
        </form>
        <p className="auth-foot">
          New household? <a className="underline" href="/register">Create a parent account</a>.
          Or <a className="underline" href="/demo">try the example</a> with no account.
          A seeded local parent is parent@example.com / homeschool-demo.
        </p>
      </main>
    </>
  );
}

export default async function NewChildPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  return (
    <main className="mx-auto max-w-lg">
      <h1 className="font-serif text-4xl">Add a child</h1>
      <p className="mt-2 text-[var(--muted)]">Nickname or first name only. Florida B.E.S.T. practice is grades 2–5. You choose the session length and the interest theme.</p>
      {params.error && <p className="note mt-4">{params.error}</p>}
      <form className="card mt-6 grid gap-4 p-5" method="post" action="/api/children">
        {params.next === "placement" ? <input type="hidden" name="next" value="placement" /> : null}
        <label className="field">
          <span>Nickname</span>
          <input name="nickname" required maxLength={20} autoComplete="off" />
        </label>
        <label className="field">
          <span>Grade</span>
          <select name="grade" defaultValue="3">
            <option value="2">Grade 2</option>
            <option value="3">Grade 3</option>
            <option value="4">Grade 4</option>
            <option value="5">Grade 5</option>
          </select>
        </label>
        <label className="field">
          <span>Session length</span>
          <select name="dailyMinutes" defaultValue="15">
            <option value="10">10 minutes</option>
            <option value="15">15 minutes</option>
            <option value="20">20 minutes</option>
          </select>
        </label>
        <label className="field">
          <span>Interest theme</span>
          <select name="interest" defaultValue="sports">
            <option value="sports">Sports</option>
            <option value="space">Space</option>
            <option value="gaming">Gaming</option>
            <option value="movies">Movies</option>
          </select>
        </label>
        <button className="btn" type="submit">Save child</button>
      </form>
    </main>
  );
}

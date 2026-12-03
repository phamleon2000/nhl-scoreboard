// nhl-picks worker: serves the scoreboard pages, and once an hour asks GitHub to run the
// "Update NHL Scoreboard" workflow (GitHub's own schedule often runs hours late).
// Needs the secret GH_TOKEN (set by "Set Up NHL Hourly Trigger.bat").
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil((async () => {
      const r = await fetch("https://api.github.com/repos/phamleon2000/nhl-scoreboard/actions/workflows/update.yml/dispatches", {
        method: "POST",
        headers: { Authorization: `Bearer ${(env.GH_TOKEN || "").trim()}`, Accept: "application/vnd.github+json", "User-Agent": "nhl-picks-hourly", "X-GitHub-Api-Version": "2022-11-28" },
        body: JSON.stringify({ ref: "main" }),
      });
      if (!r.ok) console.log("GitHub dispatch failed", r.status, await r.text());
    })());
  },
};

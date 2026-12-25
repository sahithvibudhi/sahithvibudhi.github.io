// GitHub star counts, read at build time. These numbers are used if GitHub can't be reached.
const known = {
  "sahithvibudhi/vibe-tree": 273,
  "DataPupOrg/DataPup": 310,
  "sahithvibudhi/flightdeck": 5,
};

export default async function () {
  const token = process.env.GITHUB_TOKEN;
  const entries = Object.entries(known).map(async ([repo, fallback]) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: token ? { authorization: `Bearer ${token}` } : {},
        signal: AbortSignal.timeout(8000),
      });
      const count = (await res.json()).stargazers_count;
      return [repo, Number.isInteger(count) ? count : fallback];
    } catch {
      return [repo, fallback];
    }
  });
  return Object.fromEntries(await Promise.all(entries));
}

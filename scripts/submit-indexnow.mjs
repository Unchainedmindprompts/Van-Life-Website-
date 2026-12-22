import sitemap from "../src/app/sitemap.ts";

export const INDEXNOW_KEY = "c84f92a71d6e4b3085f1e2d90a74c6b3";
export const INDEXNOW_HOST = "starryvan.com";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;

const ENDPOINTS = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
];

async function main() {
  const entries = sitemap();
  const urlList = [...new Set(entries.map((e) => e.url))];

  console.log(
    `Submitting ${urlList.length} canonical StarryVan URLs via IndexNow (Bing, ChatGPT OAI-SearchBot, Copilot & DuckAssistBot)...`
  );

  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  };

  let anyAccepted = false;

  for (const endpoint of ENDPOINTS) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    console.log(
      `  -> ${endpoint}: HTTP ${res.status} ${res.statusText}${text ? ` (${text.slice(0, 200)})` : ""}`
    );

    if (res.status === 200 || res.status === 202) {
      anyAccepted = true;
    }
  }

  if (!anyAccepted) {
    process.exitCode = 1;
    console.error("IndexNow submission did not receive HTTP 200/202.");
  } else {
    console.log(`IndexNow push succeeded for all ${urlList.length} URLs.`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}

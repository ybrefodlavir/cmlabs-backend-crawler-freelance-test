const puppeteer = require("puppeteer");
const fs = require("fs");

async function crawlAndSave(url, filename) {
  console.log(`[PROSES] Mulai meng-crawl: ${url}...`);

  try {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();

    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
    );

    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });

    const htmlContent = await page.content();

    fs.writeFileSync(filename, htmlContent);
    console.log(`[SUKSES] Hasil disimpan di: ${filename}\n`);

    await browser.close();
  } catch (error) {
    console.error(
      `[GAGAL] Terjadi kesalahan saat meng-crawl ${url}:`,
      error.message,
    );
  }
}

async function main() {
  const targetWebsites = [
    { url: "https://cmlabs.co", filename: "cmlabs.html" },
    { url: "https://sequence.day", filename: "sequence.html" },
    { url: "https://www.wikipedia.org", filename: "wikipedia.html" },
  ];

  console.log("=== Memulai Program Crawler ===\n");

  for (const target of targetWebsites) {
    await crawlAndSave(target.url, target.filename);
  }

  console.log("=== Semua Proses Selesai ===");
}

main();

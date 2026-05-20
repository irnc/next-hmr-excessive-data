import { readFile, writeFile } from "fs/promises";

/** Add your relevant code here for the issue to reproduce */
export default async function Home() {
  const n = [];

  for (let i = 0; i < 10_000_000; i++) {
    n.push(i);
  }

  await writeFile(`test.json`, JSON.stringify(n))
  await readFile(`test.json`, 'utf-8')

  return null;
}

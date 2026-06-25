const fs = require('fs');

async function fetchComponent(path, filename) {
  const url = `https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/ts-tailwind/TextAnimations/${path}`;
  const res = await fetch(url);
  const text = await res.text();
  fs.writeFileSync(filename, text);
  console.log(`Saved ${filename}`);
}

async function main() {
  await fetchComponent('TextPressure/TextPressure.tsx', 'TextPressure.txt');
  await fetchComponent('ShuffleText/ShuffleText.tsx', 'ShuffleText.txt');
}

main().catch(console.error);

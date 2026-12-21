import fs from 'node:fs/promises';
import path from 'node:path';

const places = [
  ['umag', 'Umag Croatia'],
  ['novigrad', 'Novigrad Istria Croatia'],
  ['porec', 'Porec Euphrasian Basilica Croatia'],
  ['vrsar', 'Vrsar Croatia'],
  ['rovinj', 'Rovinj Croatia'],
  ['fazana', 'Fazana Croatia'],
  ['pula', 'Pula Arena Croatia'],
  ['medulin', 'Medulin Croatia'],
  ['rabac', 'Rabac Croatia'],
  ['opatija', 'Opatija Croatia'],
  ['lovran', 'Lovran Croatia'],
  ['rijeka', 'Trsat Rijeka Croatia'],
  ['crikvenica', 'Crikvenica Croatia'],
  ['novi-vinodolski', 'Novi Vinodolski Croatia'],
  ['senj', 'Nehaj Senj Croatia'],
  ['karlobag', 'Karlobag Croatia'],
  ['nin', 'Nin Croatia'],
  ['zadar', 'Zadar Croatia'],
  ['bibinje', 'Bibinje Croatia'],
  ['sukosan', 'Sukosan Croatia'],
  ['biograd-na-moru', 'Biograd na Moru Croatia'],
  ['pakostane', 'Pakostane Croatia'],
  ['vodice', 'Vodice Croatia'],
  ['sibenik', 'Sibenik Croatia'],
  ['primosten', 'Primosten Croatia'],
  ['rogoznica', 'Rogoznica Croatia'],
  ['trogir', 'Trogir Croatia'],
  ['split', 'Split Croatia'],
  ['omis', 'Omis Croatia'],
  ['brela', 'Brela Croatia'],
  ['baska-voda', 'Baska Voda Croatia'],
  ['makarska', 'Makarska Croatia'],
  ['tucepi', 'Tucepi Croatia'],
  ['gradac', 'Gradac Croatia'],
  ['ston', 'Ston Croatia'],
  ['orebic', 'Orebic Croatia'],
  ['dubrovnik', 'Dubrovnik Croatia'],
  ['cavtat', 'Cavtat Croatia'],
  ['krk', 'Krk Croatia'],
  ['cres', 'Cres Croatia'],
  ['losinj', 'Mali Losinj Croatia'],
  ['rab', 'Rab Croatia'],
  ['ilovik', 'Ilovik Croatia'],
  ['susak', 'Susak Croatia'],
  ['unije', 'Unije Croatia'],
  ['male-srakane', 'Male Srakane Croatia'],
  ['vele-srakane', 'Vele Srakane Croatia'],
  ['pag', 'Pag Croatia'],
  ['vir', 'Vir Croatia'],
  ['silba', 'Silba Croatia'],
  ['olib', 'Olib Croatia'],
  ['premuda', 'Premuda Croatia'],
  ['ist', 'Ist Croatia'],
  ['molat', 'Molat Croatia'],
  ['sestrunj', 'Sestrunj Croatia'],
  ['rivanj', 'Rivanj Croatia'],
  ['zverinac', 'Zverinac Croatia'],
  ['dugi-otok', 'Dugi otok Croatia'],
  ['ugljan', 'Ugljan Croatia'],
  ['pasman', 'Pasman Croatia'],
  ['iz', 'Veli Iz Croatia'],
  ['rava', 'Rava Croatia'],
  ['vrgada', 'Vrgada Croatia'],
  ['babac', 'Babac Croatia'],
  ['osljak', 'Osljak Croatia'],
  ['murter', 'Murter Croatia'],
  ['kornat', 'Kornati Croatia'],
  ['prvic', 'Prvic Croatia'],
  ['zlarin', 'Zlarin Croatia'],
  ['krapanj', 'Krapanj Croatia'],
  ['kaprije', 'Kaprije Croatia'],
  ['zirje', 'Zirje Croatia'],
  ['ciovo', 'Ciovo Croatia'],
  ['drvenik-veli', 'Drvenik Veli Croatia'],
  ['drvenik-mali', 'Drvenik Mali Croatia'],
  ['solta', 'Solta Croatia'],
  ['brac', 'Bol Brac Croatia'],
  ['hvar', 'Hvar Croatia'],
  ['vis', 'Vis Croatia'],
  ['bisevo', 'Bisevo Croatia'],
  ['sveti-klement', 'Palmizana Croatia'],
  ['korcula', 'Korcula Croatia'],
  ['lastovo', 'Lastovo Croatia'],
  ['mljet', 'Mljet Croatia'],
  ['sipan', 'Sipan Croatia'],
  ['lopud', 'Lopud Croatia'],
  ['kolocep', 'Kolocep Croatia'],
  ['sinj', 'Sinj Croatia'],
  ['trilj', 'Trilj Croatia'],
  ['knin', 'Knin Croatia'],
  ['drnis', 'Drnis Croatia'],
  ['benkovac', 'Benkovac Croatia'],
  ['imotski', 'Imotski Croatia'],
  ['vrgorac', 'Vrgorac Croatia'],
  ['metkovic', 'Metkovic Croatia'],
  ['zagreb', 'Zagreb Croatia'],
  ['samobor', 'Samobor Croatia'],
  ['varazdin', 'Varazdin Croatia'],
  ['cakovec', 'Cakovec Croatia'],
  ['koprivnica', 'Koprivnica Croatia'],
  ['bjelovar', 'Bjelovar Croatia'],
  ['karlovac', 'Karlovac Croatia'],
  ['ogulin', 'Ogulin Croatia'],
  ['gospic', 'Gospic Croatia'],
  ['sisak', 'Sisak Croatia'],
  ['pozega', 'Pozega Croatia'],
  ['virovitica', 'Virovitica Croatia'],
  ['nova-gradiska', 'Nova Gradiska Croatia'],
  ['slavonski-brod', 'Slavonski Brod Croatia'],
  ['djakovo', 'Djakovo Croatia'],
  ['osijek', 'Osijek Croatia'],
  ['vinkovci', 'Vinkovci Croatia'],
  ['vukovar', 'Vukovar Croatia'],
  ['zupanja', 'Zupanja Croatia']
];

const headers = { 'User-Agent': 'CroatiaFullOfLoveBot/1.1 (contact@croatiafulloflove.local)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await fs.mkdir('images', { recursive: true });
const creditsPath = path.join('images', 'credits.json');
let credits = {};
try { credits = JSON.parse(await fs.readFile(creditsPath, 'utf8')); } catch {}

async function fetchJsonWithRetry(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    const res = await fetch(url, { headers });
    if (res.status === 429 || res.status >= 500) {
      await sleep(attempt * 6000);
      continue;
    }
    const data = await res.json();
    if (data?.error?.code === 'cirrussearch-too-busy-error') {
      await sleep(attempt * 8000);
      continue;
    }
    return data;
  }
  return null;
}

for (const [slug, query] of places) {
  const filePath = path.join('images', `${slug}.jpg`);
  try {
    const st = await fs.stat(filePath);
    if (st.size > 10000) {
      console.log('Već postoji:', slug);
      continue;
    }
  } catch {}

  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=${encodeURIComponent(query)}&prop=imageinfo&iiprop=url|extmetadata|size`;
  const data = await fetchJsonWithRetry(api);
  const pages = Object.values(data?.query?.pages || {});
  const candidates = pages
    .map((p) => ({ page: p, info: p?.imageinfo?.[0] }))
    .filter(({ info }) => info?.url && info.width >= 600 && info.width >= info.height && !info.url.toLowerCase().endsWith('.svg'));

  if (!candidates.length) {
    console.log('Nema kadra:', slug);
    await sleep(3000);
    continue;
  }

  candidates.sort((a, b) => (b.info.width * b.info.height) - (a.info.width * a.info.height));
  const { page, info } = candidates[0];

  try {
    const imgRes = await fetch(info.url, { headers });
    if (!imgRes.ok) { console.log('Greška slike:', slug); continue; }
    await fs.writeFile(filePath, Buffer.from(await imgRes.arrayBuffer()));

    const artist = (info.extmetadata?.Artist?.value || 'Wikimedia Commons').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const license = (info.extmetadata?.LicenseShortName?.value || '').trim();
    const source = page.title ? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}` : '';
    credits[slug] = { text: `Foto: ${artist}${license ? ` (${license})` : ''}`, source };
    await fs.writeFile(creditsPath, JSON.stringify(credits, null, 2));
    console.log('OK:', slug, `${info.width}x${info.height}`);
  } catch {
    console.log('Preskočeno:', slug);
  }
  await sleep(6000);
}

import fs from 'node:fs/promises';
import path from 'node:path';

const places = [
  // Istra
  ['umag', 'Umag Croatia waterfront marina'],
  ['novigrad', 'Novigrad Istria bell tower sea'],
  ['porec', 'Euphrasian Basilica Porec'],
  ['vrsar', 'Vrsar panoramic view Croatia'],
  ['rovinj', 'Rovinj old town harbor sunset'],
  ['fazana', 'Fazana waterfront Brijuni'],
  ['pula', 'Pula Arena amphitheatre sunset'],
  ['medulin', 'Medulin coast Croatia'],
  ['rabac', 'Rabac bay turquoise Croatia'],

  // Kvarner i Podvelebit
  ['opatija', 'Villa Angiolina Opatija'],
  ['lovran', 'Lovran harbor Croatia'],
  ['rijeka', 'Trsat Castle Rijeka'],
  ['crikvenica', 'Crikvenica riviera beach'],
  ['novi-vinodolski', 'Novi Vinodolski view'],
  ['senj', 'Nehaj Fortress Senj'],
  ['karlobag', 'Karlobag Velebit coast'],

  // Sjeverna Dalmacija (obala)
  ['nin', 'Church of the Holy Cross Nin'],
  ['zadar', 'Greeting to the Sun Zadar Sea Organ'],
  ['bibinje', 'Bibinje marina Croatia'],
  ['sukosan', 'Sukosan Zlatna luka'],
  ['biograd-na-moru', 'Biograd na Moru harbor'],
  ['pakostane', 'Pakostane Vrana Lake coast'],
  ['vodice', 'Vodice harbor Croatia'],
  ['sibenik', 'Cathedral of St James Sibenik'],
  ['primosten', 'Primosten peninsula Croatia'],
  ['rogoznica', 'Rogoznica Dragon Eye lake'],

  // Srednja i Južna Dalmacija (obala)
  ['trogir', 'Trogir Cathedral St Lawrence'],
  ['split', 'Saint Domnius Cathedral Split Peristyle'],
  ['omis', 'Fortica Omis Cetina canyon'],
  ['brela', 'Punta Rata beach Brela'],
  ['baska-voda', 'Baska Voda harbor Biokovo'],
  ['makarska', 'Makarska Biokovo coast'],
  ['tucepi', 'Tucepi beach Croatia'],
  ['gradac', 'Gradac Dalmatia coast'],
  ['ston', 'Walls of Ston Croatia'],
  ['orebic', 'Orebic Peljesac view'],
  ['dubrovnik', 'Dubrovnik walls Stradun sunset'],
  ['cavtat', 'Cavtat bay harbor Croatia'],

  // Najpoznatiji i svi naseljeni otoci (simboli)
  ['krk', 'Krk town cathedral Croatia'],
  ['cres', 'Cres harbor colorful houses'],
  ['losinj', 'Mali Losinj harbor colorful'],
  ['rab', 'Rab four bell towers'],
  ['ilovik', 'Ilovik island harbor'],
  ['susak', 'Susak island bay'],
  ['unije', 'Unije island Croatia'],
  ['male-srakane', 'Male Srakane Croatia'],
  ['vele-srakane', 'Vele Srakane Croatia'],
  ['pag', 'Pag bridge stone coast'],
  ['vir', 'Vir lighthouse Croatia'],
  ['silba', 'Toreta Silba tower'],
  ['olib', 'Olib Slatinica bay'],
  ['premuda', 'Premuda island Croatia'],
  ['ist', 'Ist island Croatia'],
  ['molat', 'Molat island Croatia'],
  ['sestrunj', 'Sestrunj Croatia'],
  ['rivanj', 'Rivanj Croatia'],
  ['zverinac', 'Zverinac Croatia'],
  ['dugi-otok', 'Sakarun beach Dugi otok'],
  ['ugljan', 'St Michael fortress Ugljan'],
  ['pasman', 'Pasman channel view'],
  ['iz', 'Veli Iz harbor'],
  ['rava', 'Rava island Croatia'],
  ['vrgada', 'Vrgada island beach'],
  ['babac', 'Babac island Croatia'],
  ['osljak', 'Osljak island Croatia'],
  ['murter', 'Murter harbor Croatia'],
  ['kornat', 'Kornati islands aerial'],
  ['prvic', 'Prvic Luka Croatia'],
  ['zlarin', 'Zlarin harbor Croatia'],
  ['krapanj', 'Krapanj monastery Croatia'],
  ['kaprije', 'Kaprije bay Croatia'],
  ['zirje', 'Zirje island Croatia'],
  ['ciovo', 'Ciovo Okrug coast'],
  ['drvenik-veli', 'Blue Lagoon Drvenik Veli'],
  ['drvenik-mali', 'Drvenik Mali Croatia'],
  ['solta', 'Maslinica Solta harbor'],
  ['brac', 'Zlatni Rat Bol Brac'],
  ['hvar', 'Fortica Hvar town harbor'],
  ['vis', 'Vis town harbor Croatia'],
  ['bisevo', 'Blue Cave Bisevo'],
  ['sveti-klement', 'Palmižana marina Croatia'],
  ['korcula', 'Korcula old town towers'],
  ['lastovo', 'Lastovo Skrivena luka'],
  ['mljet', 'Mljet lakes monastery'],
  ['sipan', 'Sudjuradj Sipan'],
  ['lopud', 'Lopud Sunj bay'],
  ['kolocep', 'Kolocep island Croatia'],

  // Zagora i kontinent
  ['sinj', 'Kamičak fortress Sinj'],
  ['trilj', 'Grab mills Trilj Cetina'],
  ['knin', 'Knin Fortress Croatia'],
  ['drnis', 'Meštrović mausoleum Otavice Drnis'],
  ['benkovac', 'Benkovic castle Croatia'],
  ['imotski', 'Blue Lake Imotski'],
  ['vrgorac', 'Gradina fortress Vrgorac'],
  ['metkovic', 'Neretva valley Metkovic'],
  ['zagreb', 'Zrinjevac park Zagreb Zagreb Cathedral'],
  ['samobor', 'Samobor main square castle'],
  ['varazdin', 'Varazdin Old Town castle'],
  ['cakovec', 'Zrinski castle Cakovec'],
  ['koprivnica', 'Koprivnica Zrinski square'],
  ['bjelovar', 'Bjelovar Cathedral'],
  ['karlovac', 'Karlovac Korana river'],
  ['ogulin', 'Frankopan castle Ogulin Klek'],
  ['gospic', 'Gospic Croatia'],
  ['sisak', 'Sisak Fortress Kupa'],
  ['pozega', 'Pozega Holy Trinity square'],
  ['virovitica', 'Pejacevic castle Virovitica'],
  ['nova-gradiska', 'Nova Gradiska Croatia'],
  ['slavonski-brod', 'Brod Fortress Slavonski Brod'],
  ['djakovo', 'Djakovo Cathedral'],
  ['osijek', 'Tvrdja Osijek Drava'],
  ['vinkovci', 'Vinkovci Bosut'],
  ['vukovar', 'Eltz Manor Vukovar'],
  ['zupanja', 'Zupanja Sava Croatia']
];

await fs.mkdir('images', { recursive: true });
const creditsPath = path.join('images', 'credits.json');
let credits = {};
try { credits = JSON.parse(await fs.readFile(creditsPath, 'utf8')); } catch {}

function pickBestCandidate(pages) {
  const valid = pages
    .map(p => ({ page: p, info: p?.imageinfo?.[0] }))
    .filter(({ info }) => {
      if (!info?.url || !info.width || !info.height) return false;
      const url = info.url.toLowerCase();
      if (url.endsWith('.svg') || url.endsWith('.ogg') || url.endsWith('.pdf')) return false;
      return info.width >= 900 && info.width >= info.height; // vodoravni kadar za web
    });

  if (!valid.length) return null;

  // Preferiraj novije snimke i višu rezoluciju
  valid.sort((a, b) => {
    const yearA = Number((a.info.extmetadata?.DateTimeOriginal?.value || a.info.timestamp || '').slice(0, 4)) || 0;
    const yearB = Number((b.info.extmetadata?.DateTimeOriginal?.value || b.info.timestamp || '').slice(0, 4)) || 0;
    if (yearB !== yearA) return yearB - yearA;
    return (b.info.width * b.info.height) - (a.info.width * a.info.height);
  });

  return valid[0];
}

for (const [slug, query] of places) {
  const filePath = path.join('images', `${slug}.jpg`);
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=${encodeURIComponent(query)}&prop=imageinfo&iiprop=url|extmetadata|size|timestamp`;

  try {
    const res = await fetch(api);
    if (!res.ok) continue;
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    const best = pickBestCandidate(pages);
    if (!best) {
      console.log('Nema vodoravnog kandidata:', slug);
      continue;
    }

    const { page, info } = best;
    const imgRes = await fetch(info.url);
    if (!imgRes.ok) continue;
    const buf = Buffer.from(await imgRes.arrayBuffer());
    await fs.writeFile(filePath, buf);

    const artist = (info.extmetadata?.Artist?.value || 'Wikimedia Commons')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    const license = (info.extmetadata?.LicenseShortName?.value || '').trim();
    const year = (info.extmetadata?.DateTimeOriginal?.value || info.timestamp || '').slice(0, 4);
    const source = page.title
      ? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`
      : (info.descriptionurl || '');

    credits[slug] = {
      text: `Foto: ${artist}${license ? ` (${license})` : ''}${year ? ` • ${year}` : ''}`,
      source
    };
    await fs.writeFile(creditsPath, JSON.stringify(credits, null, 2));
    console.log('OK:', slug, `${info.width}x${info.height}`, year || '');
  } catch {
    console.log('Preskočeno:', slug);
  }
}
// Downloads the chosen stock photos (Pexels, free commercial licence) into assets/.
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
export const ids = [1201996,16168372,41491702,28850990,3946659,19866439,13722888,10545146,7047613,17499879,39579091,6908560,19784188,6976094,5389621,11391948,6431858,6133070,5624978,18542702,26840203,6468928,6468935,4818711,1597776,3791136,7709195,7709208,7709145,7709180,7681290,7682087,8586182,7330917,8121260,4968506,31671228,16787680,31788945,221181,2530428,9807271,7477727,1571460,97076,6143811,4554379,13722886,8054847,16704509,7283704,6481590,8036688,9985661,26546540,6278751,7719210,4009038,6247568,17796162,8691558,33592298,4238517,7991158,29903855,355915,8037095];
await mkdir('assets', { recursive: true });
let n = 0;
for (const id of ids) {
  const f = `assets/${id}.jpg`;
  if (existsSync(f)) continue;
  const r = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1900`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) { console.log('fail', id, r.status); continue; }
  await writeFile(f, Buffer.from(await r.arrayBuffer())); n++;
}
console.log('downloaded', n);

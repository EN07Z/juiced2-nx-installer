// XACT 3 wave bank (big-endian DNBW, ver >= 42) sound parser for lib/xmop.js.
// Extracts single-stream XMA entries as [{ n, offset, size, info }] matching tools/xwb_xmop_pack.py.

const PACKET_BYTES = 2048;

export function xactSounds(d) {
  if (d.length < 52) return [];
  if (d[0] !== 0x44 || d[1] !== 0x4E || d[2] !== 0x42 || d[3] !== 0x57) return []; // 'DNBW'
  const v = new DataView(d.buffer, d.byteOffset, d.byteLength);
  const ver = v.getUint32(4, false);
  if (ver < 42) return [];
  const bankOff = v.getUint32(12, false);
  const metaOff = v.getUint32(20, false);
  const metaLen = v.getUint32(24, false);
  const dataOff = v.getUint32(44, false);
  const dataLen = v.getUint32(48, false);
  if (bankOff + 8 > d.length || metaOff + metaLen > d.length || dataOff + dataLen > d.length) return [];
  const flags = v.getUint32(bankOff, false);
  const nEntries = v.getUint32(bankOff + 4, false);
  if ((flags & 2) || !nEntries || metaLen < nEntries * 24) return [];
  const stride = Math.floor(metaLen / nEntries);
  const out = [];
  for (let i = 0; i < nEntries; ++i) {
    const o = metaOff + i * stride;
    if (o + 24 > d.length) break;
    const fmt = v.getUint32(o + 4, false);
    const po = v.getUint32(o + 8, false);
    const pl = v.getUint32(o + 12, false);
    const tag = fmt & 3;
    const channels = (fmt >>> 2) & 7;
    const rate = (fmt >>> 5) & 0x3ffff;
    // XACT3 MINI tag: 1 == XMA in Juiced 2's wave banks (2048-byte packets)
    if ((tag !== 1 && tag !== 2) || channels < 1 || channels > 2 || !pl || (pl % PACKET_BYTES) !== 0) continue;
    const fileOff = dataOff + po;
    if (fileOff + pl > d.length) continue;
    out.push({
      n: i,
      offset: fileOff,
      size: pl,
      info: { format: 'XMA', kind: 'XMA2', streams: 1, channels, rate, dataOffset: fileOff, dataSize: pl },
    });
  }
  return out;
}

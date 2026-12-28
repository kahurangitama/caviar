// The packing of the store: LZMA with lc = 0, lp = 0, pb = 2 and plain literals, as the SC6531E unpacks it in hardware.
// The same steps as os/lzma in the LOSOS' repository. Gives the bytes, or throws if the file is damaged.
export function unpack(src) {
  const head = new DataView(src.buffer, src.byteOffset, src.byteLength);
  if (src.length < 18 || src[0] !== 0x5a || head.getUint32(9, true)) throw Error('not a picture of the store');
  const size = head.getUint32(5, true);
  if (size > 1 << 24) throw Error('too large');
  const out = new Uint8Array(size);
  let range = 0xffffffff, code = head.getUint32(14), pos = 18;
  const probs = n => new Uint16Array(n).fill(1024);
  const fill = () => {
    if (range < 0x1000000) {
      range = range * 256 >>> 0;
      code = (code << 8 | (src[pos] || 0)) >>> 0;
      pos++;
    }
  };
  const bit = (p, i) => {
    fill();
    const bound = (range >>> 11) * p[i];
    if (code < bound) { range = bound; p[i] += 2048 - p[i] >> 5; return 0; }
    range -= bound; code -= bound; p[i] -= p[i] >> 5;
    return 1;
  };
  const tree = (p, n, base = 0) => {
    let m = 1;
    while (m < n) m = m << 1 | bit(p, base + m);
    return m - n;
  };
  const reverse = (p, base, bits) => {
    let m = 1, r = 0;
    for (let i = 0; i < bits; i++) { const b = bit(p, base + m); m = m << 1 | b; r |= b << i; }
    return r;
  };
  const lengths = () => ({ choice: probs(2), low: probs(32), mid: probs(32), high: probs(256) });
  const length = (l, ps) => 2 + (!bit(l.choice, 0) ? tree(l.low, 8, ps * 8) : !bit(l.choice, 1) ? 8 + tree(l.mid, 8, ps * 8) : 16 + tree(l.high, 256));
  const literal = probs(256), isMatch = probs(48), isRep = probs(12), older = [probs(12), probs(12), probs(12)], repLong = probs(48);
  const slots = probs(256), middle = probs(128), align = probs(16), matchLen = lengths(), repLen = lengths();
  let state = 0, reps = [0, 0, 0, 0], at = 0;
  const newest = k => reps.unshift(reps.splice(k, 1)[0]);
  while (at < size) {
    if (pos > src.length) throw Error('damaged');
    const ps = at & 3;
    if (!bit(isMatch, state * 4 + ps)) {
      out[at++] = tree(literal, 256);
      state = state < 4 ? 0 : state < 10 ? state - 3 : state - 6;
      continue;
    }
    let len;
    if (!bit(isRep, state)) {
      len = length(matchLen, ps);
      const slot = tree(slots, 64, Math.min(len - 2, 3) * 64);
      let far = slot;
      if (slot >= 4) {
        const bits = (slot >> 1) - 1;
        far = (2 | slot & 1) << bits;
        if (slot < 14) far += reverse(middle, far - slot, bits);
        else {
          let r = 0;
          for (let i = 4; i < bits; i++) {
            fill();
            range >>>= 1;
            const one = code >= range;
            if (one) code -= range;
            r = r << 1 | one;
          }
          far += (r << 4) + reverse(align, 0, 4);
        }
      }
      reps = [far, reps[0], reps[1], reps[2]];
      state = state < 7 ? 7 : 10;
    } else {
      if (!bit(older[0], state)) {
        if (!bit(repLong, state * 4 + ps)) {
          if (reps[0] >= at) throw Error('damaged');
          out[at] = out[at - reps[0] - 1];
          at++;
          state = state < 7 ? 9 : 11;
          continue;
        }
      } else newest(!bit(older[1], state) ? 1 : 2 + bit(older[2], state));
      len = length(repLen, ps);
      state = state < 7 ? 8 : 11;
    }
    const from = at - reps[0] - 1;
    if (from < 0 || len > size - at) throw Error('damaged');
    for (let i = 0; i < len; i++) out[at + i] = out[from + i];
    at += len;
  }
  return out;
}

// The artifact host refuses .bin files to some visitors, so build.sh stores each one as base64 text beside it.
// This makes fetch("x.bin") read "x.bin.txt" and hand back the bytes, so every loader stays as it was.
const real = globalThis.fetch.bind(globalThis);

function bytes(text) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(text);
  const raw = atob(text), out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

globalThis.fetch = async (what, how) => {
  const url = what instanceof Request ? what.url : String(what);
  if (!/\.bin(\.gz)?$/.test(url)) return real(what, how);
  const answer = await real(url + ".txt", how);
  return answer.ok ? new Response(bytes((await answer.text()).trim())) : answer;
};

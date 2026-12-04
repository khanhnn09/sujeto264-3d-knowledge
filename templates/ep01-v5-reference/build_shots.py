#!/usr/bin/env python3
"""Ghép shots.js Tập 01 v5 (72 shot = 10-12 phút A->B->C(4 chặng)->D->E, chuẩn EDSA) & chạy kiểm tra Node VM."""

from __future__ import annotations

import json
import re
import subprocess
import tempfile
from pathlib import Path

EP_DIR = Path(__file__).resolve().parent
STUDIO_DIR = EP_DIR.parent.parent / "studio"

BRAND_RE = re.compile(r"\b(?:Starlink|SpaceX|Google|Boeing|Airbus)\b", re.I)

HEADER = """/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v5 — Full 72 Shot (8-20 Phút: A->B->C[4 chặng]->D->E, chuẩn EDSA)
   Bảng tên S-264 chuẩn nét cũ · Tiếp xúc tay-đạo cụ 1:1 · Chuyện thật ⇄ Cơ chế X-Ray & Phản tư */

KAZ.config({
  hudStyle: 'dossier',
  letterbox: false,
  chapterBar: { chapters: 7, color: '#ef4444', doneColor: '#38bdf8', trackBg: 'rgba(248,250,252,0.16)' },
  captionMode: 'off',
  keywordStyle: 'highlight',
  captionStyle: 'editorial',
  capIn: 0.08,
  capOut: 0.16
});

"""


def build_meta72(tl: dict, script_list: list[dict]) -> list[dict]:
    by_id = {int(s["id"]): s for s in script_list}
    tl_by_id = {int(s["id"]): s for s in (tl.get("segments") or [])}
    meta72: list[dict] = []
    for sh in tl["shots"]:
        sid = int(sh["segment_id"])
        seg = by_id[sid]
        seg_tl = tl_by_id.get(sid) or {}
        meta72.append({
            "shot_index": int(sh["shot_index"]),
            "segment_id": sid,
            "stage": int(seg["stage"]),
            "day": int(seg["day"]),
            "speaker": str(seg.get("speaker") or "narrador"),
            "emotion": str(seg.get("emotion") or "calm"),
            "lip": str(seg_tl.get("lip_visemes") or ""),
            "dur": float(sh["dur"]),
        })
    return meta72


def main() -> int:
    tl = json.loads((EP_DIR / "timeline.json").read_text(encoding="utf-8"))
    p1 = json.loads((EP_DIR / "part1_script.json").read_text(encoding="utf-8"))
    p2 = json.loads((EP_DIR / "part2_script.json").read_text(encoding="utf-8"))
    meta72 = build_meta72(tl, p1 + p2)
    assert len(meta72) == 72, f"Expected 72 shots, got {len(meta72)}"
    meta72_raw = json.dumps(meta72, ensure_ascii=False, separators=(",", ":"))

    chunks = [HEADER, f"const META72 = {meta72_raw};\n"]
    for fn in ("src_helpers.js", "src_hook.js", "src_act1.js", "src_act2.js", "src_act3.js"):
        fp = EP_DIR / fn
        assert fp.exists(), f"Missing {fp}"
        chunks.append(f"\n/* ===== {fn} ===== */\n" + fp.read_text(encoding="utf-8").rstrip() + "\n")

    full_code = "".join(chunks)
    shots_path = EP_DIR / "shots.js"
    shots_path.write_text(full_code, encoding="utf-8")

    subprocess.run(["node", "--check", str(shots_path)], check=True)

    nocomments = re.sub(r"/\*[\s\S]*?\*/|//[^\n]*", "", full_code)
    rand_hits = len(re.findall(r"\bMath\.random\b", nocomments))
    assert rand_hits == 0, f"Phát hiện {rand_hits} lệnh Math.random trong shots.js!"

    brand_hits = BRAND_RE.findall(nocomments)
    assert not brand_hits, f"Phát hiện tên thương hiệu cấm: {brand_hits}"

    shot_blocks = re.findall(r"^\s*KAZ\.shot\(\{", full_code, flags=re.M)
    assert len(shot_blocks) == 72, f"Expected 72 top-level KAZ.shot blocks, got {len(shot_blocks)}"

    three_cjs = STUDIO_DIR / "node_modules" / "three" / "build" / "three.cjs"
    assert three_cjs.exists(), f"Missing {three_cjs}"

    mp3_dur = float(tl["meta"]["voice_mp3_dur"])
    js_harness = f"""
const fs = require('fs');
const vm = require('vm');
const THREE_RAW = require({json.dumps(str(three_cjs))});
const THREE = Object.assign({{}}, THREE_RAW, {{
  WebGLRenderer: class FakeWebGLRenderer {{
    constructor() {{ this.shadowMap = {{}}; this.capabilities = {{ isWebGL2: true, getMaxAnisotropy: () => 4 }}; this.domElement = {{ style: {{}}, addEventListener(){{}} }}; }}
    setPixelRatio() {{}} setSize() {{}} setClearColor() {{}} setRenderTarget() {{}} clear() {{}} render() {{}} compile() {{}} dispose() {{}}
  }}
}});
function mkCtx() {{
  const t = {{
    canvas: {{ width: 512, height: 256 }},
    measureText: (s) => ({{ width: String(s || '').length * 10 }}),
    createLinearGradient: () => ({{ addColorStop() {{}} }}),
    createRadialGradient: () => ({{ addColorStop() {{}} }}),
    getImageData: () => ({{ data: new Uint8ClampedArray(4) }}),
    fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, font: '16px sans-serif', filter: 'none',
    textAlign: 'left', textBaseline: 'alphabetic', globalAlpha: 1,
    shadowColor: 'transparent', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0,
    lineCap: 'butt', lineJoin: 'miter'
  }};
  return new Proxy(t, {{ get(o, k) {{ return (k in o) ? o[k] : (() => {{}}); }}, set(o, k, v) {{ o[k] = v; return true; }} }});
}}
const els = {{}};
const sb = {{
  console, Math, Array, Object, Number, String, Boolean, JSON, Map, Set, RegExp, Date, Error,
  parseFloat, parseInt, isNaN, isFinite, URLSearchParams, performance, Uint8Array, Float32Array, Int32Array,
  THREE, devicePixelRatio: 1, innerWidth: 1920, innerHeight: 1080,
  addEventListener: () => {{}}, removeEventListener: () => {{}},
  document: {{
    documentElement: {{ style: {{ setProperty() {{}}, getPropertyValue: () => '' }} }},
    createElement: (tag) => ({{ tagName: tag.toUpperCase(), width: 512, height: 256, style: {{}}, classList: {{ add(){{}}, remove(){{}}, toggle(){{}} }}, appendChild() {{}}, setAttribute() {{}}, addEventListener() {{}}, getContext: () => mkCtx() }}),
    getElementById: (id) => (els[id] || (els[id] = {{ style: {{}}, classList: {{ add(){{}}, remove(){{}}, toggle(){{}} }}, innerHTML: '', textContent: '', appendChild() {{}}, querySelectorAll: () => [], addEventListener() {{}} }})),
    querySelector: () => ({{ style: {{}}, classList: {{ add(){{}}, remove(){{}}, toggle(){{}} }}, innerHTML: '', textContent: '' }}),
    querySelectorAll: () => [], addEventListener: () => {{}}, head: {{ appendChild() {{}} }}, body: {{ appendChild() {{}} }}
  }},
  window: null, globalThis: null, location: {{ search: '' }},
  requestAnimationFrame: () => 0, setTimeout: () => 0, clearTimeout: () => {{}}
}};
sb.window = sb; sb.globalThis = sb;
vm.createContext(sb);
vm.runInContext(fs.readFileSync({json.dumps(str(STUDIO_DIR / 'kit.js'))}, 'utf8'), sb, {{ filename: 'kit.js' }});
let cfgCount = 0; const reg = [];
const origCfg = sb.KAZ.config, origShot = sb.KAZ.shot;
sb.KAZ.config = (c) => {{ cfgCount++; return origCfg ? origCfg(c) : c; }};
sb.KAZ.shot = (s) => {{ reg.push(s); return origShot ? origShot(s) : s; }};
vm.runInContext(fs.readFileSync({json.dumps(str(shots_path))}, 'utf8'), sb, {{ filename: 'shots.js' }});
if (cfgCount !== 1) throw new Error('cfgCount=' + cfgCount);
if (reg.length !== 72) throw new Error('reg.length=' + reg.length);
let regSum = 0; const errs = []; const badVig = [];
for (let i = 0; i < reg.length; i++) {{
  const s = reg[i]; regSum += Number(s.dur);
  if (s.vignette !== false) badVig.push(i);
  try {{
    const st = s.setup(sb.KAZ);
    [0, 0.25, 0.55, 0.85, 1.0].forEach(frac => st.update(s.dur * frac, frac));
    const p = st.camera.position;
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) errs.push('shot ' + i + ' NaN');
  }} catch (e) {{ errs.push('shot ' + i + ': ' + (e && e.message ? e.message : e)); }}
}}
console.log(JSON.stringify({{ count: reg.length, sumDur: +regSum.toFixed(6), mp3: {mp3_dur}, diff: +Math.abs(regSum - {mp3_dur}).toFixed(6), badVig, errs }}));
"""
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(js_harness)
        tp = Path(tf.name)
    try:
        res = subprocess.run(["node", str(tp)], capture_output=True, text=True, check=True)
    finally:
        tp.unlink(missing_ok=True)
    info = json.loads(res.stdout.strip().splitlines()[-1])
    print("[EP01V5 VM]", info)
    assert info["count"] == 72, f"Expected 72 shots, got {info['count']}"
    assert not info["badVig"], f"Shots missing vignette:false: {info['badVig']}"
    assert not info["errs"], f"VM errors: {info['errs']}"
    assert info["diff"] <= 0.05, f"Duration drift too high: {info['diff']}"
    print("EP01V5_VM_PASS=True")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

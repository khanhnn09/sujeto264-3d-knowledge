#!/usr/bin/env python3
"""Cong cu dong bo kien thuc Kenh 3 (@Sujeto264 Cel-3D) qua Git/GitHub (collect / status / push / pull)."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

PLUGIN_DIR = Path(__file__).resolve().parent.parent
MAX_FILE_BYTES = 512 * 1024  # 512 KB limit per knowledge/template file

SECRET_PATTERNS = (
    re.compile(r"\bgho_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAIza[0-9A-Za-z\-_]{20,}\b"),
    re.compile(r"(?i)\b(?:INDEXTTS_API_KEY|API_KEY|PASSWORD)\s*=\s*['\"][^'\"]{6,}['\"]"),
)

TEMPLATE_FILES = (
    "build_shots.py",
    "part1_script.json",
    "part2_script.json",
    "seo-youtube.json",
    "sfx_cues.json",
    "src_helpers.js",
    "src_hook.js",
    "src_act1.js",
    "src_act2.js",
    "src_act3.js",
)


def find_workspace_root(explicit_root: str | None = None) -> Path:
    if explicit_root:
        root = Path(explicit_root).resolve()
        if (root / "production" / "video-3d-claude" / "kenh-3-sujeto264").exists():
            return root
        raise FileNotFoundError(f"Workspace root missing production/video-3d-claude/kenh-3-sujeto264: {root}")
    for start in (Path.cwd(), PLUGIN_DIR):
        for p in (start, *start.parents):
            if (p / "production" / "video-3d-claude" / "kenh-3-sujeto264").exists():
                return p
    raise FileNotFoundError("Could not detect workspace root automatically; pass --root <workspace-path>")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def check_safe_file(src: Path) -> None:
    size = src.stat().st_size
    if size > MAX_FILE_BYTES:
        raise ValueError(f"Refusing oversized file (> 512 KB): {src} ({size} bytes)")
    text = src.read_text(encoding="utf-8", errors="replace")
    for pat in SECRET_PATTERNS:
        if pat.search(text):
            raise ValueError(f"Refusing file with potential hardcoded secret ({pat.pattern}): {src}")


def tracked_sources(root: Path) -> list[tuple[Path, str]]:
    k3 = root / "production" / "video-3d-claude" / "kenh-3-sujeto264"
    pairs: list[tuple[Path, str]] = [
        (k3 / "QUY-TRINH-SAN-XUAT.md", "references/QUY-TRINH-SAN-XUAT.md"),
        (k3 / "CHANNEL.md", "references/CHANNEL.md"),
    ]
    roadmap = root / "production" / "video-2d-claude" / "kenh-Sujeto264" / "lich-video.md"
    if roadmap.exists():
        pairs.append((roadmap, "references/roadmap-15-episodes.md"))
    ep01 = k3 / "01-11-dias-sin-dormir"
    for fn in TEMPLATE_FILES:
        src = ep01 / fn
        if src.exists():
            pairs.append((src, f"templates/ep01-v5-reference/{fn}"))
    return pairs


def normalize_copy(src: Path, dst: Path) -> bool:
    check_safe_file(src)
    dst.parent.mkdir(parents=True, exist_ok=True)
    new_bytes = src.read_bytes()
    if dst.exists() and dst.read_bytes() == new_bytes:
        return False
    dst.write_bytes(new_bytes)
    return True


def build_manifest() -> dict:
    pjson = json.loads((PLUGIN_DIR / "plugin.json").read_text(encoding="utf-8"))
    entries = []
    for p in sorted(PLUGIN_DIR.rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(PLUGIN_DIR).as_posix()
        if rel.startswith(".git/") or rel == "MANIFEST.json" or "__pycache__" in rel or rel.endswith(".pyc"):
            continue
        entries.append({
            "path": rel,
            "bytes": p.stat().st_size,
            "sha256": sha256_file(p),
        })
    total_bytes = sum(e["bytes"] for e in entries)
    return {
        "plugin": pjson["name"],
        "version": pjson.get("version", "1.0.0"),
        "repository": pjson.get("repository", ""),
        "updated_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "file_count": len(entries),
        "total_kb": round(total_bytes / 1024, 2),
        "files": entries,
    }


def cmd_collect(root_arg: str | None) -> int:
    root = find_workspace_root(root_arg)
    pairs = tracked_sources(root)
    changed = 0
    for src, rel in pairs:
        if not src.exists():
            raise FileNotFoundError(f"Missing required source file: {src}")
        if normalize_copy(src, PLUGIN_DIR / rel):
            changed += 1

    manifest = build_manifest()
    manifest_path = PLUGIN_DIR / "MANIFEST.json"
    if manifest_path.exists():
        old = json.loads(manifest_path.read_text(encoding="utf-8"))
        if old.get("files") == manifest["files"] and old.get("version") == manifest["version"]:
            manifest["updated_utc"] = old["updated_utc"]
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[COLLECT OK] synced={len(pairs)} updated={changed} | total_files={manifest['file_count']} size={manifest['total_kb']} KB")
    return 0


def run_git(args: list[str], check: bool = True, capture: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", *args],
        cwd=str(PLUGIN_DIR),
        check=check,
        text=True,
        encoding="utf-8",
        errors="replace",
        capture_output=capture,
    )


def cmd_status(root_arg: str | None) -> int:
    manifest_path = PLUGIN_DIR / "MANIFEST.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}
    git_dir = PLUGIN_DIR / ".git"
    if git_dir.exists():
        head = run_git(["rev-parse", "--short", "HEAD"], check=False).stdout.strip() or "(uncommitted)"
        branch = run_git(["branch", "--show-current"], check=False).stdout.strip() or "main"
        dirty = [ln for ln in run_git(["status", "--short"], check=False).stdout.splitlines() if ln.strip()]
    else:
        head, branch, dirty = "(no-git)", "-", []

    print(f"[STATUS] plugin={PLUGIN_DIR.name} branch={branch} head={head} files={manifest.get('file_count', 0)} size={manifest.get('total_kb', 0)} KB dirty={len(dirty)}")
    try:
        root = find_workspace_root(root_arg)
        outdated = []
        for src, rel in tracked_sources(root):
            dst = PLUGIN_DIR / rel
            if not src.exists():
                continue
            if not dst.exists() or sha256_file(src) != sha256_file(dst):
                outdated.append(rel)
        if outdated:
            print(f"[WORKSPACE DIFF] {len(outdated)} file(s) modified in workspace (run 'push' to sync):")
            for item in outdated:
                print(f"  - {item}")
        else:
            print("[WORKSPACE DIFF] In sync with latest collected plugin snapshot.")
    except FileNotFoundError:
        print("[WORKSPACE DIFF] Workspace kenh-3-sujeto264 not present (standalone/server check).")
    return 0


def cmd_push(root_arg: str | None, message: str | None) -> int:
    cmd_collect(root_arg)
    run_git(["add", "-A"])
    diff_chk = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=str(PLUGIN_DIR))
    if diff_chk.returncode == 0:
        print("[PUSH SKIP] Nothing changed in plugin knowledge; already up to date.")
        run_git(["push", "origin", "main"], capture=False)
        return 0
    msg = message or f"sync: update Sujeto 264 3D knowledge ({datetime.now().strftime('%Y-%m-%d %H:%M')})"
    run_git(["commit", "-m", msg], capture=False)
    run_git(["push", "origin", "main"], capture=False)
    head = run_git(["rev-parse", "--short", "HEAD"]).stdout.strip()
    print(f"[PUSH OK] origin/main updated to {head}")
    return 0


def cmd_pull(root_arg: str | None, apply_workspace: bool) -> int:
    run_git(["pull", "--ff-only", "origin", "main"], capture=False)
    log_out = run_git(["log", "-1", "--stat"]).stdout.strip()
    print(f"[PULL OK] Latest commit:\n{log_out}")
    if apply_workspace:
        root = find_workspace_root(root_arg)
        k3 = root / "production" / "video-3d-claude" / "kenh-3-sujeto264"
        applied = 0
        for rel, target in (
            ("references/QUY-TRINH-SAN-XUAT.md", k3 / "QUY-TRINH-SAN-XUAT.md"),
            ("references/CHANNEL.md", k3 / "CHANNEL.md"),
        ):
            src = PLUGIN_DIR / rel
            if src.exists():
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, target)
                applied += 1
        print(f"[APPLY OK] Synced {applied} core markdown docs into {k3} (episode outputs untouched).")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Collect and sync Sujeto 264 3D knowledge plugin via GitHub")
    ap.add_argument("--root", default=None, help="Explicit workspace root path")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("collect", help="Refresh references/ and templates/ from workspace and update MANIFEST.json")
    sub.add_parser("status", help="Show git status, bundle size, and unsynced workspace diffs")
    p_push = sub.add_parser("push", help="Collect latest workspace docs/templates, commit, and push to origin/main")
    p_push.add_argument("-m", "--message", default=None, help="Custom git commit message")
    p_pull = sub.add_parser("pull", help="Fast-forward pull latest updates from origin/main")
    p_pull.add_argument("--apply-workspace", action="store_true", help="Copy updated QUY-TRINH-SAN-XUAT.md and CHANNEL.md into workspace")

    args = ap.parse_args()
    if args.cmd == "collect":
        return cmd_collect(args.root)
    if args.cmd == "status":
        return cmd_status(args.root)
    if args.cmd == "push":
        return cmd_push(args.root, args.message)
    if args.cmd == "pull":
        return cmd_pull(args.root, args.apply_workspace)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())

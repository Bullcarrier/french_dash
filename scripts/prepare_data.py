#!/usr/bin/env python3
"""
prepare_data.py
───────────────
Downloads the full Académie française conjugation dataset
(ShingZhanho/verbe-conjugaison-academie-francaise, ~6,358 verbs)
and generates an updated js/data.js for the French Practice dashboard.

Usage:
    python scripts/prepare_data.py

Requirements:
    pip install requests

What it does:
  1. Downloads verbs.min.json from the GitHub release (~XX MB)
  2. Extracts the most useful tenses for practice
  3. Writes js/data_full.js (complete) and js/data.js (all verbs, curated tenses)
  4. Backs up the original js/data.js → js/data_curated_backup.js

The output file keeps the same format/API as the original data.js so the app
works without any other changes. Just reload index.html after running.
"""

import json
import os
import re
import sys
import urllib.request
import urllib.error
import shutil
from pathlib import Path

# ─── CONFIG ───────────────────────────────────────────────────────────────────

RELEASE_URL = (
    "https://github.com/ShingZhanho/verbe-conjugaison-academie-francaise"
    "/releases/download/v0.4.0/verbs.min.json"
)

# Tenses to extract from the dataset (maps API key → our app key)
TENSE_MAP = {
    "present":       "présent",
    "imparfait":     "imparfait",
    "passe_compose": "passé_composé",
    "futur_simple":  "futur",
    "conditionnel_present": "conditionnel",
    "subjonctif_present":   "subjonctif",
    "imperatif_present":    "impératif",
}

# Person index mapping from API keys to our [je, tu, il, nous, vous, ils] array
# API uses merged keys like "1sm;1sf" — we map to position 0-5
PERSON_TO_IDX = {
    "1sm": 0, "1sf": 0,
    "2sm": 1, "2sf": 1,
    "3sm": 2, "3sf": 2, "3sn": 2,
    "1pm": 3, "1pf": 3,
    "2pm": 4, "2pf": 4,
    "3pm": 5, "3pf": 5,
}

# If present, mark these verbs as using être auxiliary
ETRE_VERBS = {
    "aller", "venir", "partir", "arriver", "entrer", "sortir", "naître",
    "mourir", "rester", "tomber", "monter", "descendre", "retourner",
    "passer", "devenir", "revenir", "rentrer", "repartir", "ressortir",
    "redescendre", "remonter", "retomber",
}

# Curated list: most common/educational verbs to include
# Set to None to include ALL verbs from the dataset
TOP_VERBS = None  # None = include everything

# ─── SCRIPT ROOT ──────────────────────────────────────────────────────────────
SCRIPT_DIR = Path(__file__).parent
PROJECT_DIR = SCRIPT_DIR.parent
JS_DIR      = PROJECT_DIR / "js"
CACHE_FILE  = SCRIPT_DIR / "verbs_cache.min.json"
OUTPUT_FILE = JS_DIR / "data.js"
BACKUP_FILE = JS_DIR / "data_curated_backup.js"

# ─── DOWNLOAD ─────────────────────────────────────────────────────────────────

def download_dataset():
    """Download verbs.min.json with progress indicator."""
    if CACHE_FILE.exists():
        print(f"[cache] Using cached dataset: {CACHE_FILE}")
        print("        Delete scripts/verbs_cache.min.json to force re-download.")
        return CACHE_FILE.read_bytes()

    print(f"[download] Fetching dataset from GitHub...")
    print(f"           {RELEASE_URL}")

    try:
        req = urllib.request.Request(
            RELEASE_URL,
            headers={"User-Agent": "french-practice-setup/1.0"}
        )
        with urllib.request.urlopen(req, timeout=60) as resp:
            total = int(resp.headers.get("Content-Length", 0))
            chunks = []
            downloaded = 0
            while True:
                chunk = resp.read(65536)
                if not chunk:
                    break
                chunks.append(chunk)
                downloaded += len(chunk)
                if total:
                    pct = downloaded / total * 100
                    mb  = downloaded / 1_048_576
                    print(f"\r  {mb:.1f} MB / {total/1_048_576:.1f} MB ({pct:.0f}%)", end="", flush=True)
            print()

        data = b"".join(chunks)
        CACHE_FILE.write_bytes(data)
        print(f"[cache] Saved to {CACHE_FILE}")
        return data

    except urllib.error.URLError as e:
        print(f"\n[error] Download failed: {e}")
        sys.exit(1)


# ─── PROCESS ──────────────────────────────────────────────────────────────────

def resolve_merged_persons(form_dict):
    """
    The API uses merged keys like "1sm;1sf" → same form for both.
    Returns a flat dict: { "1sm": form, "1sf": form, ... }
    """
    resolved = {}
    for key, form in form_dict.items():
        for part in key.split(";"):
            resolved[part.strip()] = form
    return resolved


def extract_tense(verb_data, voice_key, mode_key, tense_key):
    """
    Extract a 6-element conjugation array [je, tu, il, nous, vous, ils]
    from the nested verb data structure.
    Returns None if not found.
    """
    try:
        tense_data = verb_data[voice_key][mode_key][tense_key]
    except (KeyError, TypeError):
        return None

    flat = resolve_merged_persons(tense_data)

    result = [None] * 6
    for person_key, form in flat.items():
        idx = PERSON_TO_IDX.get(person_key)
        if idx is not None and result[idx] is None:
            result[idx] = form

    # Return None if completely empty
    if all(v is None for v in result):
        return None

    return result


def detect_voice(verb_data):
    """Detect primary active voice key."""
    for key in ("voix_active_avoir", "voix_active_etre", "voix_active"):
        if key in verb_data:
            return key
    return None


def detect_auxiliary(verb_name, verb_data):
    """Detect auxiliary (avoir or être) from voice key."""
    voice = detect_voice(verb_data)
    if verb_name in ETRE_VERBS:
        return "être"
    if voice == "voix_active_etre":
        return "être"
    if voice == "voix_active_avoir":
        return "avoir"
    return "avoir"


def extract_past_participle(verb_data, voice_key):
    """Extract masculine singular past participle."""
    try:
        pp_data = verb_data[voice_key]["participe"]["passe"]
        if isinstance(pp_data, dict):
            return pp_data.get("sm") or pp_data.get("sf") or list(pp_data.values())[0]
        return str(pp_data)
    except (KeyError, TypeError):
        return None


def classify_group(verb_name, verb_data):
    """Rough group classification."""
    if verb_name.endswith("er") and verb_name not in ("être", "aller"):
        # Check if it has the -iss- infix in présent
        voice = detect_voice(verb_data)
        if voice:
            try:
                nous = verb_data[voice]["indicatif"]["present"].get("1pm;1pf", "")
                if nous.endswith("issons"):
                    return "2e groupe"
            except (KeyError, TypeError):
                pass
        return "1er groupe"
    if verb_name.endswith("ir"):
        voice = detect_voice(verb_data)
        if voice:
            try:
                nous = verb_data[voice]["indicatif"]["present"].get("1pm;1pf", "")
                if nous.endswith("issons"):
                    return "2e groupe"
            except (KeyError, TypeError):
                pass
    return "irrégulier"


def convert_verb(verb_name, raw):
    """Convert one verb from the API format to our app format."""
    voice = detect_voice(raw)
    if not voice:
        return None

    aux = detect_auxiliary(verb_name, raw)
    pp  = extract_past_participle(raw, voice) or ""
    group = classify_group(verb_name, raw)

    tags = [group]
    if aux == "être":
        tags.append("être")
    if verb_name in ("pouvoir", "vouloir", "devoir", "falloir", "savoir"):
        tags.append("modal")
    if raw.get("h_aspire"):
        tags.append("h_aspiré")

    # Build tenses
    tenses = {}

    # Indicatif tenses
    indicatif_map = {
        "présent":      ("indicatif", "present"),
        "imparfait":    ("indicatif", "imparfait"),
        "passé_composé":("indicatif", "passe_compose"),
        "futur":        ("indicatif", "futur_simple"),
    }
    for app_key, (mode, api_tense) in indicatif_map.items():
        forms = extract_tense(raw, voice, mode, api_tense)
        if forms:
            tenses[app_key] = forms

    # Conditionnel
    cond = extract_tense(raw, voice, "conditionnel", "present")
    if cond:
        tenses["conditionnel"] = cond

    # Subjonctif
    subj = extract_tense(raw, voice, "subjonctif", "present")
    if subj:
        tenses["subjonctif"] = subj

    # Impératif
    imp = extract_tense(raw, voice, "imperatif", "present")
    if imp:
        tenses["impératif"] = imp

    # Skip verbs with no useful tenses at all
    if not tenses.get("présent"):
        return None

    return {
        "group": group,
        "auxiliary": aux,
        "pp": pp,
        "tags": tags,
        "tenses": tenses,
    }


# ─── GENERATE JS ──────────────────────────────────────────────────────────────

def to_js_value(val, indent=0):
    """Recursively convert Python value to compact JS literal."""
    pad = "  " * indent

    if val is None:
        return "null"
    if isinstance(val, bool):
        return "true" if val else "false"
    if isinstance(val, (int, float)):
        return str(val)
    if isinstance(val, str):
        escaped = val.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
        return f'"{escaped}"'
    if isinstance(val, list):
        items = [to_js_value(v, indent + 1) for v in val]
        return "[" + ", ".join(items) + "]"
    if isinstance(val, dict):
        lines = []
        for k, v in val.items():
            safe_key = k if re.match(r'^[a-zA-Z_$][a-zA-Z0-9_$]*$', k) else f'"{k}"'
            lines.append(f'{pad}  {safe_key}: {to_js_value(v, indent + 1)}')
        return "{\n" + ",\n".join(lines) + f"\n{pad}}}"
    return str(val)


def generate_js(verbs_dict, source_name):
    """Generate the full data.js content."""
    lines = [
        "// French Grammar Practice Database",
        f"// Auto-generated by scripts/prepare_data.py",
        f"// Source: {source_name}",
        f"// Total verbs: {len(verbs_dict)}",
        "//",
        "// Run: python scripts/prepare_data.py  to regenerate",
        "",
        "const DB = {",
        "",
        "  verbs: {",
    ]

    for verb_name, verb_data in sorted(verbs_dict.items()):
        escaped_name = verb_name.replace('"', '\\"')
        js_val = to_js_value(verb_data, 2)
        lines.append(f'    "{escaped_name}": {js_val},')
        lines.append("")

    lines += [
        "  },",
        "",
        # Persons metadata (same as original)
        '  persons: [',
        '    { key: "je",   label: "je",       index: 0 },',
        '    { key: "tu",   label: "tu",       index: 1 },',
        '    { key: "il",   label: "il/elle",  index: 2 },',
        '    { key: "nous", label: "nous",     index: 3 },',
        '    { key: "vous", label: "vous",     index: 4 },',
        '    { key: "ils",  label: "ils/elles",index: 5 }',
        '  ],',
        "",
        '  tenseLabels: {',
        '    présent:       { label: "Présent",             short: "présent",  color: "#0055A4" },',
        '    imparfait:     { label: "Imparfait",            short: "imperf",   color: "#4A90D9" },',
        '    passé_composé: { label: "Passé Composé",        short: "p.c.",     color: "#EF4135" },',
        '    futur:         { label: "Futur Simple",         short: "futur",    color: "#2E7D32" },',
        '    conditionnel:  { label: "Conditionnel Présent", short: "cond.",    color: "#F57F17" },',
        '    subjonctif:    { label: "Subjonctif Présent",   short: "subj.",    color: "#6A1B9A" },',
        '    impératif:     { label: "Impératif",            short: "impér.",   color: "#BF360C" }',
        '  },',
        "",
    ]

    # Embed grammar and sentence exercises from original (we keep those)
    try:
        orig_js = (PROJECT_DIR / "js" / "data_curated_backup.js").read_text(encoding="utf-8")
        # Extract grammarExercises section
        gm = re.search(r'grammarExercises:\s*(\[.*?\]),\s*\n\s*// ─── SENTENCE', orig_js, re.DOTALL)
        se = re.search(r'sentenceExercises:\s*(\[.*?\]),\s*\n\s*// ─── FLASHCARD', orig_js, re.DOTALL)
        fc = re.search(r'flashcardSets:\s*(\[.*?\]),\s*\n\s*// ─── METADATA', orig_js, re.DOTALL)

        lines.append("  // ─── GRAMMAR RULES EXERCISES (kept from curated file) ──")
        lines.append("  grammarExercises: " + (gm.group(1) if gm else "[]") + ",")
        lines.append("")
        lines.append("  sentenceExercises: " + (se.group(1) if se else "[]") + ",")
        lines.append("")
        lines.append("  flashcardSets: " + (fc.group(1) if fc else "[]") + ",")
        lines.append("")
    except Exception:
        lines += [
            "  grammarExercises: [],",
            "  sentenceExercises: [],",
            "  flashcardSets: [],",
            "",
        ]

    lines += [
        "  meta: {",
        f'    version: "2.0.0",',
        f'    source: "{source_name}",',
        f'    verbCount: {len(verbs_dict)},',
        '    lastUpdated: "' + __import__('datetime').date.today().isoformat() + '"',
        "  }",
        "};",
        "",
        "// Helpers",
        "DB.getVerbList = () => Object.keys(DB.verbs);",
        "DB.getVerb = (name) => DB.verbs[name] || null;",
        "DB.getVerbsByTag = (tag) => Object.entries(DB.verbs)",
        "  .filter(([, v]) => v.tags && v.tags.includes(tag))",
        "  .map(([name]) => name);",
        "DB.getConjugation = (verbName, tense, personIdx) => {",
        "  const verb = DB.verbs[verbName];",
        "  if (!verb) return null;",
        "  const t = verb.tenses[tense];",
        "  if (!t) return null;",
        "  return t[personIdx];",
        "};",
    ]

    return "\n".join(lines)


# ─── MAIN ──────────────────────────────────────────────────────────────────────

def main():
    print("=" * 60)
    print("  French Practice – Data Preparation Script")
    print("=" * 60)

    # 1. Backup current data.js
    if OUTPUT_FILE.exists() and not BACKUP_FILE.exists():
        shutil.copy(OUTPUT_FILE, BACKUP_FILE)
        print(f"[backup] {OUTPUT_FILE.name} → {BACKUP_FILE.name}")

    # 2. Download dataset
    raw_bytes = download_dataset()

    # 3. Parse
    print("[parse] Parsing JSON...")
    try:
        raw_data = json.loads(raw_bytes.decode("utf-8"))
    except json.JSONDecodeError as e:
        print(f"[error] JSON parse failed: {e}")
        sys.exit(1)

    print(f"[parse] Found {len(raw_data)} verb entries")

    # 4. Convert
    print("[convert] Converting verb data...")
    verbs = {}
    skipped = 0
    verb_list = list(raw_data.items())

    if TOP_VERBS:
        verb_list = [(v, d) for v, d in verb_list if v in TOP_VERBS]

    for i, (verb_name, verb_raw) in enumerate(verb_list):
        if i % 500 == 0:
            print(f"  {i}/{len(verb_list)}...", end="\r", flush=True)

        converted = convert_verb(verb_name, verb_raw)
        if converted:
            verbs[verb_name] = converted
        else:
            skipped += 1

    print(f"\n[convert] Done: {len(verbs)} verbs converted, {skipped} skipped")

    # 5. Generate JS
    print("[generate] Writing js/data.js...")
    source_name = "Académie française (ShingZhanho/verbe-conjugaison-academie-francaise v0.4.0)"
    js_content = generate_js(verbs, source_name)
    OUTPUT_FILE.write_text(js_content, encoding="utf-8")

    size_kb = OUTPUT_FILE.stat().st_size / 1024
    print(f"[done] {OUTPUT_FILE} written ({size_kb:.0f} KB, {len(verbs)} verbs)")
    print()
    print("Next steps:")
    print("  1. Open index.html in your browser (or refresh if already open)")
    print("  2. The app now uses the full Académie française dataset")
    print()


if __name__ == "__main__":
    main()

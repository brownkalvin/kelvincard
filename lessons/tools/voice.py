"""Makes the voiceover and timings for the animated lessons.

  python tools/voice.py                 every lesson
  python tools/voice.py pythagoras      just that one

Run it from the lessons folder. Needs Node, `pip install kokoro-onnx soundfile`, and kokoro-v1.0.onnx and
voices-v1.0.bin (from the kokoro-onnx releases page) in the folder named by KOKORO_DIR. It all runs on this computer.
Writes audio/<lesson>.mp3 and cues.js. Afterwards, raise that lesson's `sound` number and the cues.js number in index.html.
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

# Two British voices mixed half and half: Alice's pitch moves about more, and Emma keeps it warm and clear. Emma alone sounded flat.
VOICES, SPEED, GAP, ASK_GAP, SCENE_GAP = { "bf_emma":0.5, "bf_alice":0.5 }, 0.98, 0.75, 0.95, 1.35
NODE = r"""
const fs = require("fs"), vm = require("vm"), html = fs.readFileSync("index.html", "utf8");
const spoken = require("./tools/spoken.js");
const files = [...html.matchAll(/src="([\w-]+)\.js/g)].map(m=>m[1]).filter(f=>!["player", "kit", "cues", "theme"].includes(f));
const box = { LESSONS:[] }; vm.createContext(box);
vm.runInContext(fs.readFileSync("kit.js", "utf8"), box);
for(const f of files) vm.runInContext(fs.readFileSync(f+".js", "utf8"), box);
console.log(JSON.stringify(box.LESSONS.map(l=>({ id:l.id, lines:l.scenes.flatMap(s=>s.steps.map((t, i)=>({ say:t.say||spoken(t.sub), ask:!!t.ask, first:i===0 }))) }))));
"""
lessons = json.loads(subprocess.run(["node", "-e", NODE], capture_output=True, check=True, encoding="utf8").stdout)
folder = os.environ.get("KOKORO_DIR", ".")
kokoro = Kokoro(os.path.join(folder, "kokoro-v1.0.onnx"), os.path.join(folder, "voices-v1.0.bin"))
VOICE = sum(kokoro.get_voice_style(name) * part for name, part in VOICES.items())
made = {}
for lesson in lessons:
    if sys.argv[1:] and lesson["id"] not in sys.argv[1:]:
        continue
    parts, marks, at, rate = [], [], 0, 24000
    lines = lesson["lines"]
    for idx, line in enumerate(lines):
        sound, rate = kokoro.create(line["say"], voice=VOICE, speed=SPEED, lang="en-gb")
        loud = np.flatnonzero(np.abs(sound) > 0.004)              # trim the silence at each end
        sound = sound[max(0, loud[0] - 900): loud[-1] + 2400]
        next_first = idx + 1 < len(lines) and lines[idx + 1].get("first", False)
        gap_sec = ASK_GAP if line["ask"] else (SCENE_GAP if next_first else GAP)
        gap = np.zeros(int(rate * gap_sec), dtype=np.float32)
        marks.append([round(at / rate, 2), round((at + len(sound)) / rate, 2)])
        parts += [sound, gap]; at += len(sound) + len(gap)
    whole = np.concatenate(parts); whole = whole / np.abs(whole).max() * 0.89
    sf.write(f"audio/{lesson['id']}.mp3", whole, rate, format="MP3", subtype="MPEG_LAYER_III", bitrate_mode="CONSTANT", compression_level=0.75)
    made[lesson["id"]] = marks
    print(lesson["id"], len(marks), "lines", round(at / rate), "s", os.path.getsize(f"audio/{lesson['id']}.mp3") // 1024, "KB", flush=True)
cues = json.loads(open("cues.js", encoding="utf8").read().split("CUES, ", 1)[1].rsplit(")", 1)[0]) if os.path.exists("cues.js") else {}
cues.update(made)
with open("cues.js", "w", encoding="utf8", newline="\n") as f:
    f.write("// When each spoken line starts and ends, in seconds. Made by tools/voice.py.\nObject.assign(CUES, " + json.dumps(cues, separators=(",", ":")) + ");\n")

"""Reads lines in your own voice with VoxCPM2, on this computer.

read:   python voxcpm2.py read MODEL_DIR TAKES_DIR TAKES.json LINES.json OUT_DIR [--refs a,b,c] [--tries 3]
        TAKES_DIR holds NAME.wav recordings, TAKES.json their exact words {name: text}, LINES.json is [{name, text}]
choose: python choose.py (see that file) keeps the reading most like you and cuts it into lines
"""
import argparse, json, os
from pathlib import Path

os.environ.update(HF_HUB_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1", PYTORCH_ENABLE_MPS_FALLBACK="1", TOKENIZERS_PARALLELISM="false")
import numpy as np, soundfile as sf, torch

p = argparse.ArgumentParser()
p.add_argument("cmd", choices=["read"])
for a in ("model", "takes", "words", "lines", "out"): p.add_argument(a, type=Path)
p.add_argument("--refs", help="take names to learn from, 10 to 15 seconds in all; default: the first three")
p.add_argument("--tries", type=int, default=3)
o = p.parse_args()

words, lines = json.loads(o.words.read_text()), json.loads(o.lines.read_text())
refs = o.refs.split(",") if o.refs else list(words)[:3]
o.out.mkdir(parents=True, exist_ok=True)
parts = []
for r in refs:
    a, rate = sf.read(o.takes / f"{r}.wav")
    a = a.mean(1) if a.ndim > 1 else a
    parts += [a * (0.08 / np.sqrt(np.mean(a**2))), np.zeros(int(rate * 0.35))]
ref = str(o.out / ".ref.wav")
sf.write(ref, np.clip(np.concatenate(parts[:-1]), -1, 1), rate)

from voxcpm import VoxCPM
m = VoxCPM.from_pretrained(str(o.model), load_denoiser=False, optimize=False)
for l in lines:
    for k in range(o.tries):
        torch.manual_seed(k + 1); np.random.seed(k + 1)
        a = np.asarray(m.generate(text=l["text"], cfg_value=2.0, inference_timesteps=10, reference_wav_path=ref, prompt_wav_path=ref, prompt_text=" ".join(words[r] for r in refs))).ravel()
        sf.write(o.out / f"{l['name']}-{k}.wav", a, m.tts_model.sample_rate)
        print(l["name"], k, round(len(a) / m.tts_model.sample_rate, 1), "s", flush=True)

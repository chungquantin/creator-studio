# Reading a clip in your own voice

Two free models, both running on your own computer. Use only your own voice, or one you have permission to use, and turn on the platform's AI-generated label when posting.

| Tool | Model | Use |
|---|---|---|
| `voxcpm2.py` | [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2), Apache 2.0, about 5 GB | The reading voice for clips |
| `clone.py` | [VieNeu-TTS v3 Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo), Apache 2.0 | Learns `VOICE.npz`, and an older reading voice |
| `choose.py` | uses `VOICE.npz` | Keeps the reading most like you and cuts it into lines |

## Set up

```bash
uv venv --python 3.12 .venv-voxcpm && uv pip install --python .venv-voxcpm/bin/python voxcpm==2.0.3 torch==2.8.0 torchaudio==2.8.0 torchcodec==0.7.0 transformers==4.57.1
uv venv --python 3.12 .venv-vieneu && uv pip install --python .venv-vieneu/bin/python vieneu==3.9.1 soundfile
```

Keep those versions: with torch 2.16 and transformers 5, VoxCPM2 gave only noise. Download the model files into one folder.

Record about a minute of clean lines as `takes/NAME.wav`, at least one of them 5 to 8 seconds long, and write their exact words in `takes.json` as `{"NAME": "words"}`.

## Read

```bash
.venv-vieneu/bin/python clone.py learn voices/me.npz takes
.venv-voxcpm/bin/python voxcpm2.py read MODEL_DIR takes takes.json passages.json read --refs a,b,c --tries 3
.venv-vieneu/bin/python choose.py voices/me.npz passages.json read lines
```

Put lines that share one thought in the same passage: they flow better, and very short lines read alone sound least like you.

```json
[{"name": "a+b", "text": "First line. Second line.", "parts": ["First line.", "Second line."]}]
```

The score judges tone of voice, not words, and a cut can land on the wrong pause. Listen to every line before publishing.

Whoever has your recordings or `VOICE.npz` can sound like you, so think before putting them in a public repository. Tin's own are in [voices/](../../../voices/).

"""Score, foley and voice for 새벽 세 시의 친구 (Halftone Dossier) -> out/mix.wav
usage: $LIB/.venv/bin/python mix.py   (needs events.json from core/render/events.mjs)"""
import json, os, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, 'timeline.json'))); EV = json.load(open(os.path.join(HERE, 'events.json')))['ev']
DUR_IN = TL['dur']
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sys.argv = [sys.argv[0], os.path.join(HERE, 'out', 'mix.wav')]
exec(open(os.path.join(HERE, 'tools', 'instr.py')).read())          # the library demo's synth instruments (kick, snare, pluck, bass, pad, stamp, whoosh…)
BEAT = TL['beat']; BAR = BEAT * 4
Lt = TL['lines']
# ---------- sections: groove / quiet / dark ----------
T = lambda i: Lt[i]['t0']
QUIET = [(0, T('cb02') - 0.3), (T('cb10'), T('cb11')), (Lt['cb27']['t0'], DUR + 1)]       # pad only
STOP = [(Lt['cb10']['t1'], T('cb11')), (Lt['cb25']['t1'], T('cb26'))]                      # music out (silences)
def state(t):
    if any(a <= t < b for a, b in STOP): return 'stop'
    if any(a <= t < b for a, b in QUIET): return 'quiet'
    return 'groove'
# chords in A minor / C major, one per bar: Am F C G
PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
ROOT = [45, 41, 48, 43]
MEL = [[76, 0, 72, 0, 74, 76, 0, 72], [72, 0, 69, 72, 0, 74, 72, 0], [67, 0, 72, 76, 0, 74, 72, 0], [74, 0, 71, 0, 67, 71, 74, 0]]
nbar = int(DUR / BAR) + 1
mus_L = np.zeros(N); mus_R = np.zeros(N)
L0, R0 = L.copy(), R.copy()
for b in range(nbar):
    t0 = b * BAR; k = b % 4; st = state(t0 + 0.01)
    if st == 'stop': continue
    add(pad(PROG[k], BAR), t0, 0.16 if st == 'quiet' else 0.12)
    if st == 'quiet':
        if k == 0: add(bell(PROG[k][2] + 12, 2.0), t0, 0.12)
        continue
    for i in range(8):
        tt = t0 + i * BEAT / 2
        if state(tt) != 'groove': continue
        if i % 2 == 0: add(kick(0.9), tt, 0.32)
        if i in (2, 6): add(clap(), tt, 0.16)
        add(hat(i % 2 == 1), tt, 0.10, 0.25)
        add(bass(ROOT[k] + (12 if i in (3, 7) else 0), BEAT / 2 * 0.9), tt, 0.20)
        m = MEL[k][i]
        if m and b % 8 >= 4: add(pluck(m), tt, 0.10, -0.2)
music = np.stack([L, R]); L[:] = 0; R[:] = 0
# ---------- foley from the picture's events ----------
for e in EV:
    t = e['t']
    if e['type'] == 'stamp': add(stamp(), t, 0.55)
    elif e['type'] == 'shutter': add(shutter(), t, 0.5)
    elif e['type'] == 'wipe': add(whoosh(0.44), t - 0.22, 0.22)
for l in TL['lines'].values():                 # a small pop when each caption bar arrives
    add(pop(900), l['t0'], 0.06)
sfx = np.stack([L, R]); L[:] = 0; R[:] = 0
# ---------- voice ----------
voice = np.zeros((2, N))
for i, l in Lt.items():
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'voice', i + '.mp3'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64)
    a = int(l['t0'] * SR); v = v[: max(0, N - a)]
    voice[:, a:a + len(v)] += v
# ducking: music -9 dB under the voice, with 80 ms attack and 300 ms release
env_v = np.abs(voice[0]); win = int(0.05 * SR)
lvl = np.convolve(env_v, np.ones(win) / win, mode='same')
on = (lvl > 0.01).astype(float)
duck = np.zeros(N); g = 0.0
att, rel = 1 - np.exp(-1 / (0.08 * SR)), 1 - np.exp(-1 / (0.3 * SR))
for i in range(0, N, 64):
    tgt = on[i]; g += (tgt - g) * (1 - (1 - (att if tgt > g else rel)) ** 64); duck[i:i + 64] = g
music *= (1 - 0.65 * duck)
# voice: gentle compression (by RMS)
vr = np.sqrt(np.convolve(voice[0] ** 2, np.ones(win) / win, mode='same')) + 1e-6
gain = np.minimum(1, (0.12 / vr) ** 0.4); voice *= gain
v_rms = np.sqrt(np.mean(voice[0][on > 0] ** 2)) if on.any() else 0.1
m_rms = np.sqrt(np.mean(music ** 2)) + 1e-9
music *= (v_rms / 3.2) / m_rms           # music about 10 dB under the voice
sfx *= (v_rms / 2.0) / (np.sqrt(np.mean(sfx ** 2)) * 6 + 1e-9)
mix = voice * 1.0 + music + sfx
t = np.arange(N) / SR
mix *= np.clip((DUR - t) / 0.8, 0, 1)
mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.3) * 0.9
out = (mix.T * 32767).astype(np.int16)
import wave
w = wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes()); w.close()
print('mix ok', out.shape)

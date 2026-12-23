"""Makes shared/sounds from SFX Kit by Wyzowl (CC0): https://github.com/wyzowl/sfx-kit
Run: python3 tools/make-sounds.py <folder with the kit's .flac files>. Needs ffmpeg.
Each sound is made mono, brought to an even loudness and saved as a small MP3.
To swap a sound, change its name on the right and run this again."""
import array, math, pathlib, subprocess, sys

SOUNDS = {   # name in the games: (name in the kit, how loud from 0 to 1)
    "right": ("notification-success-soft", 1), "wrong": ("notification-error-soft", .8), "finish": ("notification-success-fanfare", 1),
    "tap": ("click-tap-medium", .35), "drop": ("impact-light-firm", .6), "thud": ("impact-medium-soft", .8), "clank": ("impact-heavy-hard", .7),
    "spring": ("move-spring", .5), "whoosh": ("whoosh-medium-soft", .45), "plug": ("mechanical-latch-light", .6), "buzz": ("digital-denied", .4),
    "crane": ("mechanical-ratchet-heavy", .5), "dial": ("mechanical-ratchet-light", .5), "unlock": ("mechanical-lock-heavy", .9), "alarm": ("digital-breach", .4),
    "splash": ("props-splash", .8), "hop": ("pop-large-bubble", .7), "coin": ("money-coin-drop", .5), "bill": ("foley-paper-touch", .6), "register": ("money-register", .8),
    "bell": ("props-shop-bell", .5), "jump": ("swish-soft", .4), "ding": ("tone-ding-high", .5), "fall": ("notification-failure-deflate", .5), "power": ("digital-power-up", .8),
}
RATE = 44100
out = pathlib.Path(__file__).parent.parent / "shared/sounds"
kit = {p.stem: p for p in pathlib.Path(sys.argv[1]).rglob("*.flac")}
for name, (source, loud) in SOUNDS.items():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", kit[source], "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = array.array("f", raw)
    n = RATE // 20
    rms = max(math.sqrt(sum(x * x for x in a[i:i + n]) / n) for i in range(0, max(1, len(a) - n // 2), n // 2))   # the loudest twentieth of a second
    gain = min(.16 * loud / rms, .85 / max(map(abs, a)))
    a = array.array("f", (x * gain for x in a))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "64k", out / (name + ".mp3")], input=a.tobytes(), check=True)
    print(f"{name:9} {len(a) / RATE:.2f}s gain {gain:.2f} peak {max(map(abs, a)):.2f} {(out / (name + '.mp3')).stat().st_size} bytes")

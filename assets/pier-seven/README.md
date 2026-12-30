# Pier Seven · 七号码头

Replay a 60-second short from a two-episode script. **The original footage contains a magenta test code. Only share the masked master.** The approval files are fixtures for this fictional edit.

## Run locally · 本机复跑

Use a new directory on macOS or Linux. Install Python 3.12, Node.js 24 or 26, npm, curl, tar, FFmpeg and ffprobe. FFmpeg needs libx264, AAC, the subtitles filter and a Latin font such as Arial or Liberation Sans. Allow a few GB of working space and time for software video encoding.

```sh
python3.12 replay.py --prepare
python3.12 replay.py
```

The first command downloads five exact release archives, checks SHA-256 and installs ScreenForge's locked dependencies under runtime with install scripts disabled. Review tools.json, replay.py and the npm lock before running. The second command works offline, creates a new pier-seven-* folder, and prints the master path and SHA-256. It never needs a model, microphone or API key. You can specify a fresh directory with `--out NAME`.

If you already have the archives, put the five files named in tools.json in one directory and use `python3.12 replay.py --prepare --archives /path/to/files`. The same hashes are enforced. With the required npm packages cached for this platform, set `npm_config_offline=true` to prepare entirely offline.

在新目录中解压后，先联网执行第一条命令，核对五个正式包并安装依赖。第二条可断网运行，每次都会新建输出目录。完成后打开 pier-seven.mp4，核对 receipts.json。源画面里有虚构的洋红色测试码，请只分享遮罩后的成片。所有批准均为这个虚构项目的测试输入。

## What to verify · 如何核对

1. **Dramake** compares two episodes. The second begins with the wrong coat and an open letter. Inspect the two edits in rejected.json under `continuity_patch`. The replay checks those exact changes, applies repair.json to a new copy and validates it. Compare mistakes.json with continuity.json and read the ten complete lines in dialogues.v1.json.
2. **CutBridge** reads the shot manifest and writes cut.json and pier.fcpxml. Check the two projections of pier.04 at 21 seconds against the full 18.5–23.5 second line. The FCPXML media references need relinking. The edit proceeds with the manifest. The separate matrix.json reports every offline adapter case, including degradations, expected rejections and failures. No commercial editor was used.
3. **RevCut** imports the original dialogue table and the converted manifest. The script unchecks one Spanish take, verifies that confirmation and rendering both fail, then restores the approved fixture. Compare delivery/verification.json and duck.json. The latter subtracts each dry stem from the mix and compares the remaining bed to the original over 1–4 and 5.75–6.25 seconds.
4. **HotClip** applies brand-style.v1.json on both exports, using two timed phrases per English cue. The second export reads the first clips.json with --captions-only. Compare the seven intervals, all 1,440 frame timestamps, decoded audio and corrected word in revision.json. Each approval is checked against its own media before the first approval is rejected on the revision.
5. **ScreenForge** renders the corrected cut with a padded source mask before camera motion. FFmpeg compresses that masked render for the browser. The test in render-check.json counts co-located U and V chroma samples above 172 on every decoded frame. The bright patch must be present on every input frame and absent from every output frame. This test is specific to this marker. It does not protect the source, other tracks, audio or unrelated sensitive content.

Compare timing, file contents and the results of the checks. Fonts, codecs and new review identities can change file hashes. The published hashes refer to one run. Confirm voice, text and timing with a real reviewer before delivering real work.

核对两集连续性、跨镜台词、三语混音、剪点和遮罩测试结果。兼容矩阵反映软件回读，包含降级、拒读和失败，未在商业剪辑器实机验证。FCPXML 需要重链媒体，本片沿用镜头清单。新生成的审片编号、字体和编码器可能改变哈希。页面上的摘要对应已发布的这一次复跑。

## Materials · 素材

The illustrations, fictional script, translations, synthetic narration and surf were made for this example. No third-party footage, music or customer material is included. The audio files are prepared inputs, each with ten five-second slots at 24 kHz. The voices were generated locally with Kokoro via sherpa-onnx, using the US English and Chinese voices in kokoro-multi-lang-v1_1 and the Spanish voice in kokoro-multi-lang-v1_0. Model weights are not included. Filtered seeded noise produces the surf. The waveform display uses the narration inputs and an illustrated ducking envelope. The delivery tests measure the resulting audio.

The original media and text in this fixture are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) to the extent the author holds rights. The release tools, fonts and dependencies keep their own licenses.

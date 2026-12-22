# 무용함의 멜로디 v7 — 에셋 출처 · 라이선스 (CREDITS)

무용함의 멜로디 v7의 `실제 샘플 + IR` 하이브리드 엔진이 불러오는 모든 외부 오디오 파일의 출처, 작성자, 라이선스, 원본 정보, 가공 내역, SHA-256, 길이, 용량을 기록합니다. (기준일: 2026-12-23)

## 요약

| 구분 | 파일 수 | 용량 | 라이선스 |
|---|---:|---:|---|
| 실제 공간 IR (OpenAIR, University of York) | 3 | 1258 KB | **CC BY 4.0** (표기 + 변경 표시) |
| 실제 악기 샘플 (VCSL · VSCO-2-CE · BigSoundBank) | 21 | 653 KB | **CC0 1.0** (퍼블릭 도메인) |
| 실제 자연음 루프 (BigSoundBank) | 6 | 2349 KB | **CC0 1.0** (퍼블릭 도메인) |
| **합계** | **30** | **4.16 MB (4,361,744 bytes)** | |

모든 파일은 라이선스가 명시된 공개 소스에서 직접 받아 `ffmpeg`/Python으로 가공했습니다(스크래핑·불명확 출처 없음). CC0 파일은 저작권을 포기한 퍼블릭 도메인이며, CC BY 4.0 파일(IR 3종)은 아래에 작성자를 표기하고 가공(트림·정규화·포맷 변환) 사실을 명시함으로써 조건을 충족합니다.

- CC0 1.0 Universal: https://creativecommons.org/publicdomain/zero/1.0/
- CC BY 4.0 International: https://creativecommons.org/licenses/by/4.0/
- OpenAIR 프로젝트 페이지: https://www.york.ac.uk/physics-engineering-technology/research/communication-technologies/projects/open-acoustic-impulse-response-library/ · 데이터 라이선스(CC-BY-4.0) 확인: https://audeering.github.io/datasets/datasets/openair.html
- VCSL 라이선스: https://github.com/sgossner/VCSL/blob/master/LICENSE · VSCO-2-CE 라이선스: https://github.com/sgossner/VSCO-2-CE/blob/master/LICENSE · BigSoundBank 라이선스 안내: https://bigsoundbank.com/licenses.html

## 사용 방식 (앱 매핑)

- **IR 리버브**: `ConvolverNode`에 3종 IR을 그대로 연결. `목조 다실` = ir_dasi_wood.wav, `산사 홀` = ir_sansa_hall.wav, `동굴 석실` = ir_cave_stone.wav.
- **악기**: 펄트/업라이트 피아노(`felt_piano`), 하프(`harp`, `harp_harm`), 대금(`flute`)은 가장 가까운 샘플을 `playbackRate`로 피치 시프트해 연주. 싱잉볼(`singing_bowl`)은 `bowl_strike.mp3`(기준 305 Hz)을 피치 시프트. 가야금(`gayageum`) 및 패드·첼로 드론은 실제 샘플이 없어 v6.2 물리 합성 유지.
- **자연음**: 수(水) 계곡물, 화(火) 장작불, 월(月) 밤 풀벌레, 일(日) 새벽 새소리, 목(木)/토(土) 나뭇잎 바람(바람 연동 시에만), 날씨 '비' 베드에 실제 루프를 사용. 나머지 층·이벤트는 v6.2 합성 유지.
- 루프는 30초 구간 끝과 처음 2초를 크로스페이드해 이음매 없이 반복되도록 만들었습니다.

## 1. 실제 공간 임펄스 응답 (Convolution Reverb IR)

### `ir/ir_dasi_wood.wav` — 목조 다실 — Terry's Typing Room IR (stereo ORTF)

- **출처**: OpenAIR (Open Acoustic Impulse Response Library), University of York AudioLab
- **작성자/저작권자**: University of York AudioLab (Dr. Damian T. Murphy / Joseph Rees-Jones)
- **라이선스**: CC BY 4.0 (Creative Commons Attribution 4.0 International) — https://creativecommons.org/licenses/by/4.0/
- **출처 페이지**: https://www.york.ac.uk/physics-engineering-technology/research/communication-technologies/projects/open-acoustic-impulse-response-library/
- **원본 파일 URL**: https://webfiles.york.ac.uk/OPENAIR/IRs/terrys-typing-room/stereo/terrys_typing_ortf.wav
- **원본**: terrys_typing_ortf.wav · 96 kHz · 24-bit · stereo · 5.80 s · 3,341,002 bytes
- **가공**: direct-sound onset trim, 1.50 s, 2 ms fade-in, 350 ms raised-cosine fade-out, peak normalised to 0.85, converted to 44.1 kHz / 16-bit stereo WAV
- **메모**: Small wood-framed glazed gallery room (Terry's Typing Room, University of York); RT60 ≈ 0.65 s. Mapped to '목조 다실'.
- **최종 파일**: ir/ir_dasi_wood.wav · 1.5초 · 44100 Hz · 2ch · pcm_s16le · 264,644 bytes (258.4 KB)
- **SHA-256**: `59f9a4c8c8e697c06113d7e195014173aaebed6b5c00b92c87b3cc272bb85642`

### `ir/ir_sansa_hall.wav` — 산사 홀 — York Minster IR (stereo ORTF)

- **출처**: OpenAIR (Open Acoustic Impulse Response Library), University of York AudioLab
- **작성자/저작권자**: University of York AudioLab (Dr. Damian T. Murphy / Joseph Rees-Jones)
- **라이선스**: CC BY 4.0 (Creative Commons Attribution 4.0 International) — https://creativecommons.org/licenses/by/4.0/
- **출처 페이지**: https://www.york.ac.uk/physics-engineering-technology/research/communication-technologies/projects/open-acoustic-impulse-response-library/
- **원본 파일 URL**: https://webfiles.york.ac.uk/OPENAIR/IRs/york-minster/stereo/minster1_000_ortf_48k.wav
- **원본**: minster1_000_ortf_48k.wav · 48 kHz · 24-bit · stereo · 10.0 s · 2,880,044 bytes
- **가공**: direct-sound onset trim, 2.80 s, 2 ms fade-in, 450 ms raised-cosine fade-out, peak normalised to 0.85, 44.1 kHz / 16-bit stereo WAV
- **메모**: York Minster cathedral, measured directly under the tower midpoint (source-receiver 23.69 m); RT60 ≈ 5 s. Mapped to '산사 홀'.
- **최종 파일**: ir/ir_sansa_hall.wav · 2.8초 · 44100 Hz · 2ch · pcm_s16le · 493,960 bytes (482.4 KB)
- **SHA-256**: `7333d3a17342d068c120bc8da6a3cf0786a81f32eb2ba92801326e8afbd21e5c`

### `ir/ir_cave_stone.wav` — 동굴 석실 — Hamilton Mausoleum IR (stereo ORTF)

- **출처**: OpenAIR (Open Acoustic Impulse Response Library), University of York AudioLab
- **작성자/저작권자**: University of York AudioLab (Dr. Damian T. Murphy / Joseph Rees-Jones)
- **라이선스**: CC BY 4.0 (Creative Commons Attribution 4.0 International) — https://creativecommons.org/licenses/by/4.0/
- **출처 페이지**: https://www.york.ac.uk/physics-engineering-technology/research/communication-technologies/projects/open-acoustic-impulse-response-library/
- **원본 파일 URL**: https://webfiles.york.ac.uk/OPENAIR/IRs/hamilton-mausoleum/stereo/hm2_000_ortf_48k.wav
- **원본**: hm2_000_ortf_48k.wav · 48 kHz · 24-bit · stereo · 15.0 s · 4,320,044 bytes
- **가공**: direct-sound onset trim, 3.00 s, 2 ms fade-in, 500 ms raised-cosine fade-out, peak normalised to 0.85, 44.1 kHz / 16-bit stereo WAV
- **메모**: Hamilton Mausoleum main chamber (centre, source-receiver 4.79 m), long stone reverb; RT60 ≈ 7–8 s. Mapped to '동굴 석실'.
- **최종 파일**: ir/ir_cave_stone.wav · 3.0초 · 44100 Hz · 2ch · pcm_s16le · 529,244 bytes (516.8 KB)
- **SHA-256**: `c105545b7927f290060927a19d8468e6096632a5ad0387befb739e286e5a258e`

## 2. 실제 악기 샘플

### `samples/piano_A2.mp3` — Upright Piano (Knight) — A2 (MIDI 45)

- **출처**: VCSL (Versilian Community Sample Library) — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_A2.wav
- **원본**: Player_vl1_rr1_A2.wav · 44.1 kHz · 24-bit · stereo · 21.72 s · 5,748,202 bytes
- **가공**: mono, onset trim, 4.0 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_A2.mp3 · 4.0초 · 44100 Hz · 1ch · mp3 · 40,795 bytes (39.8 KB)
- **SHA-256**: `aa8924b18544bb3de454e491fafb254aecf81f5fdae6d1121ca27fa35bf0c80a`

### `samples/piano_F3.mp3` — Upright Piano (Knight) — F3 (MIDI 53)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_F3.wav
- **원본**: Player_vl1_rr1_F3.wav · 44.1 kHz · 24-bit · stereo · 16.92 s · 4,476,550 bytes
- **가공**: mono, onset trim, 4.0 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_F3.mp3 · 4.0초 · 44100 Hz · 1ch · mp3 · 40,795 bytes (39.8 KB)
- **SHA-256**: `f551a68b04ccb8c0c5044dd82e546de710a5c35207110867f879398f35d999c1`

### `samples/piano_G3.mp3` — Upright Piano (Knight) — G3 (MIDI 55)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_G3.wav
- **원본**: Player_vl1_rr1_G3.wav · 44.1 kHz · 24-bit · stereo · 17.17 s · 4,545,196 bytes
- **가공**: mono, onset trim, 4.0 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_G3.mp3 · 4.0초 · 44100 Hz · 1ch · mp3 · 40,795 bytes (39.8 KB)
- **SHA-256**: `3daf214dfdf76b6cc14b70f4ac8cf61e05d807a5bd13a9bf38949b74bf2be0aa`

### `samples/piano_A3.mp3` — Upright Piano (Knight) — A3 (MIDI 57)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_A3.wav
- **원본**: Player_vl1_rr1_A3.wav · 44.1 kHz · 24-bit · stereo · 12.11 s · 3,204,940 bytes
- **가공**: mono, onset trim, 3.6 s, 3 ms fade-in, 600 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_A3.mp3 · 3.6초 · 44100 Hz · 1ch · mp3 · 36,615 bytes (35.8 KB)
- **SHA-256**: `f4eaaa23bc92637667b1f58d38fcea961beead17246ab7cd936066267dec7ea5`

### `samples/piano_A4.mp3` — Upright Piano (Knight) — A4 (MIDI 69)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_A4.wav
- **원본**: Player_vl1_rr1_A4.wav · 44.1 kHz · 24-bit · stereo · 11.88 s · 3,144,364 bytes
- **가공**: mono, onset trim, 3.2 s, 3 ms fade-in, 600 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_A4.mp3 · 3.2초 · 44100 Hz · 1ch · mp3 · 32,697 bytes (31.9 KB)
- **SHA-256**: `32070f3696250943a6db6c4c7e3c5083229c8ef840a03be7043da9aff9e054d0`

### `samples/piano_F5.mp3` — Upright Piano (Knight) — F5 (MIDI 77)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_F5.wav
- **원본**: Player_vl1_rr1_F5.wav · 44.1 kHz · 24-bit · stereo · 9.84 s · 2,605,408 bytes
- **가공**: mono, onset trim, 2.8 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_F5.mp3 · 2.8초 · 44100 Hz · 1ch · mp3 · 28,779 bytes (28.1 KB)
- **SHA-256**: `c30f9ea4bf056c85bfa380202996aada378856f2c80fe6a579e37eb1d765e732`

### `samples/piano_G5.mp3` — Upright Piano (Knight) — G5 (MIDI 79)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_G5.wav
- **원본**: Player_vl1_rr1_G5.wav · 44.1 kHz · 24-bit · stereo · 10.77 s · 2,851,384 bytes
- **가공**: mono, onset trim, 2.8 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_G5.mp3 · 2.8초 · 44100 Hz · 1ch · mp3 · 28,779 bytes (28.1 KB)
- **SHA-256**: `a7975c0db46f0570a93099a21465bd84138d163fd681c5b070f26e5c490bf361`

### `samples/piano_A5.mp3` — Upright Piano (Knight) — A5 (MIDI 81)

- **출처**: VCSL — Upright Piano, Knight
- **작성자/저작권자**: Versilian Studios / Sam Gossner & contributors; sampled by Simon Dalzell (Ivy Audio) for VSCO 2 Pro
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Zithers/Upright%20Piano%2C%20Knight/Sustains/Player_vl1_rr1_A5.wav
- **원본**: Player_vl1_rr1_A5.wav · 44.1 kHz · 24-bit · stereo · 8.52 s · 2,254,930 bytes
- **가공**: mono, onset trim, 2.8 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **최종 파일**: samples/piano_A5.mp3 · 2.8초 · 44100 Hz · 1ch · mp3 · 28,779 bytes (28.1 KB)
- **SHA-256**: `124e63798a0a6532e4d9faaa5a3c9a404b3a7504824635e4f57d3d6e38f277da`

### `samples/harp_C3.mp3` — Concert Harp — C3 (MIDI 48)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_C3_mf3.wav
- **원본**: KSHarp_C3_mf3.wav · 44.1 kHz · 16-bit · stereo · 10.66 s · 1,886,028 bytes
- **가공**: mono, onset trim, 3.4 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_C3.mp3 · 3.4초 · 44100 Hz · 1ch · mp3 · 27,837 bytes (27.2 KB)
- **SHA-256**: `536d81c553c0d761b725f758d0c5f57ee8f24630401eee0341330567ff0e17f6`

### `samples/harp_G3.mp3` — Concert Harp — G3 (MIDI 55)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_G3_mf1.wav
- **원본**: KSHarp_G3_mf1.wav · 44.1 kHz · 16-bit · stereo · 10.24 s · 1,806,874 bytes
- **가공**: mono, onset trim, 3.2 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_G3.mp3 · 3.2초 · 44100 Hz · 1ch · mp3 · 26,165 bytes (25.6 KB)
- **SHA-256**: `ea18bc15eb004b036d6c3a76b7ef07ddf4704c6c875bb5a31069ae52ca70351e`

### `samples/harp_D4.mp3` — Concert Harp — D4 (MIDI 62)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_D4_mf1.wav
- **원본**: KSHarp_D4_mf1.wav · 44.1 kHz · 16-bit · stereo · 10.89 s · 1,921,690 bytes
- **가공**: mono, onset trim, 3.0 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_D4.mp3 · 3.0초 · 44100 Hz · 1ch · mp3 · 24,493 bytes (23.9 KB)
- **SHA-256**: `eaeee68439f102cd07081e0b8214b8f9b00cecee499a713fb2416f4d4d26db8d`

### `samples/harp_A4.mp3` — Concert Harp — A4 (MIDI 69)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_A4_mf1.wav
- **원본**: KSHarp_A4_mf1.wav · 44.1 kHz · 16-bit · stereo · 12.15 s · 2,143,618 bytes
- **가공**: mono, onset trim, 3.0 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_A4.mp3 · 3.0초 · 44100 Hz · 1ch · mp3 · 24,493 bytes (23.9 KB)
- **SHA-256**: `5203cf1ab63f5b16bf73363de53de66a9cab9f77d8665f2035cb5dc1d47c95fb`

### `samples/harp_C5.mp3` — Concert Harp — C5 (MIDI 72)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_C5_mf1.wav
- **원본**: KSHarp_C5_mf1.wav · 44.1 kHz · 16-bit · stereo · 7.01 s · 1,237,142 bytes
- **가공**: mono, onset trim, 2.8 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_C5.mp3 · 2.8초 · 44100 Hz · 1ch · mp3 · 23,030 bytes (22.5 KB)
- **SHA-256**: `a585c48621564a8b2aa454da41c7dbd063831d88ca3c021a57689d174e02f987`

### `samples/harp_E5.mp3` — Concert Harp — E5 (MIDI 76)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_E5_mf1.wav
- **원본**: KSHarp_E5_mf1.wav · 44.1 kHz · 16-bit · stereo · 6.64 s · 1,171,586 bytes
- **가공**: mono, onset trim, 2.6 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_E5.mp3 · 2.6초 · 44100 Hz · 1ch · mp3 · 21,358 bytes (20.9 KB)
- **SHA-256**: `a46f60c5b2f44a35835c4b43f4ab40dc0857c2828b0d3840131f1d0228789ccd`

### `samples/harp_G5.mp3` — Concert Harp — G5 (MIDI 79)

- **출처**: VCSL (Versilian Community Sample Library) — Concert Harp
- **작성자/저작권자**: Versilian Studios LLC / Sam Gossner & contributors
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VCSL
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VCSL/master/Chordophones/Composite%20Chordophones/Concert%20Harp/KSHarp_G5_mf1.wav
- **원본**: KSHarp_G5_mf1.wav · 44.1 kHz · 16-bit · stereo · 5.95 s · 1,049,778 bytes
- **가공**: mono, onset trim, 2.6 s, 3 ms fade-in, 500 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/harp_G5.mp3 · 2.6초 · 44100 Hz · 1ch · mp3 · 21,358 bytes (20.9 KB)
- **SHA-256**: `b63420596b6479ed6a9ef9c85233cdbac8cad0fcab05f3e9316a682c95a8463f`

### `samples/flute_C4.mp3` — Flute (non-vibrato sustain) — C4 (MIDI 60)

- **출처**: VSCO 2 Community Edition (VSCO-2-CE) — Flute / susNV
- **작성자/저작권자**: Versilian Studios LLC — recorded by Sam Gossner & Simon Dalzell; cut by Elan Hickler / Soundemote
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VSCO-2-CE
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/Woodwinds/Flute/susNV/LDFlute_susNV_C4_v1_1.wav
- **원본**: LDFlute_susNV_C4_v1_1.wav · 44.1 kHz · 24-bit · stereo · 10.28 s · 2,722,056 bytes
- **가공**: mono, onset trim, 3.4 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/flute_C4.mp3 · 3.4초 · 44100 Hz · 1ch · mp3 · 27,837 bytes (27.2 KB)
- **SHA-256**: `97eb029ed0f98177c2d4790f8c224e2470df2d7e288976ccccca4ae9d3db74e7`

### `samples/flute_A4.mp3` — Flute (non-vibrato sustain) — A4 (MIDI 69)

- **출처**: VSCO 2 Community Edition (VSCO-2-CE) — Flute / susNV
- **작성자/저작권자**: Versilian Studios LLC — recorded by Sam Gossner & Simon Dalzell; cut by Elan Hickler / Soundemote
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VSCO-2-CE
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/Woodwinds/Flute/susNV/LDFlute_susNV_A4_v1_1.wav
- **원본**: LDFlute_susNV_A4_v1_1.wav · 44.1 kHz · 24-bit · stereo · 13.08 s · 3,460,842 bytes
- **가공**: mono, onset trim, 3.4 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/flute_A4.mp3 · 3.4초 · 44100 Hz · 1ch · mp3 · 27,837 bytes (27.2 KB)
- **SHA-256**: `97f88347b30054402f63ff793244c845d3504ad2b006705dad2f07a5876de172`

### `samples/flute_C5.mp3` — Flute (non-vibrato sustain) — C5 (MIDI 72)

- **출처**: VSCO 2 Community Edition (VSCO-2-CE) — Flute / susNV
- **작성자/저작권자**: Versilian Studios LLC — recorded by Sam Gossner & Simon Dalzell; cut by Elan Hickler / Soundemote
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VSCO-2-CE
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/Woodwinds/Flute/susNV/LDFlute_susNV_C5_v1_1.wav
- **원본**: LDFlute_susNV_C5_v1_1.wav · 44.1 kHz · 24-bit · stereo · 9.41 s · 2,491,416 bytes
- **가공**: mono, onset trim, 3.2 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/flute_C5.mp3 · 3.2초 · 44100 Hz · 1ch · mp3 · 26,165 bytes (25.6 KB)
- **SHA-256**: `4121fd2411476482c9111edbf54b58897476b142fb6a7d3178bbe350177f14a2`

### `samples/flute_A5.mp3` — Flute (non-vibrato sustain) — A5 (MIDI 81)

- **출처**: VSCO 2 Community Edition (VSCO-2-CE) — Flute / susNV
- **작성자/저작권자**: Versilian Studios LLC — recorded by Sam Gossner & Simon Dalzell; cut by Elan Hickler / Soundemote
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VSCO-2-CE
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/Woodwinds/Flute/susNV/LDFlute_susNV_A5_v1_1.wav
- **원본**: LDFlute_susNV_A5_v1_1.wav · 44.1 kHz · 24-bit · stereo · 10.90 s · 2,885,970 bytes
- **가공**: mono, onset trim, 3.0 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/flute_A5.mp3 · 3.0초 · 44100 Hz · 1ch · mp3 · 24,493 bytes (23.9 KB)
- **SHA-256**: `7f86d5eb1d52ff13a57abce4bf8b21ac18f94f56acd77b7d09bab2a54f737a0e`

### `samples/flute_C6.mp3` — Flute (non-vibrato sustain) — C6 (MIDI 84)

- **출처**: VSCO 2 Community Edition (VSCO-2-CE) — Flute / susNV
- **작성자/저작권자**: Versilian Studios LLC — recorded by Sam Gossner & Simon Dalzell; cut by Elan Hickler / Soundemote
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://github.com/sgossner/VSCO-2-CE
- **원본 파일 URL**: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/Woodwinds/Flute/susNV/LDFlute_susNV_C6_v1_1.wav
- **원본**: LDFlute_susNV_C6_v1_1.wav · 44.1 kHz · 24-bit · stereo · 6.11 s · 1,618,152 bytes
- **가공**: mono, onset trim, 3.0 s, 3 ms fade-in, 700 ms fade-out, peak normalised to 0.88, MP3 72 kbps 44.1 kHz
- **최종 파일**: samples/flute_C6.mp3 · 3.0초 · 44100 Hz · 1ch · mp3 · 24,493 bytes (23.9 KB)
- **SHA-256**: `ded0be7c5ef49cd61bf47af899a89958de1397c219c98f61a55f145e73188bed`

### `samples/bowl_strike.mp3` — Tibetan Bowl Struck #1 — singing bowl strike (fundamental ≈ 305 Hz; mapped to D♯4 / MIDI 63)

- **출처**: BigSoundBank — Tibetan Bowl Struck #1 (sound #1110)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/tibetan-bowl-struck-s1110.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/bwf-en/1110.wav
- **원본**: 1110.wav · 48 kHz · 16-bit · mono · 30.0 s · 2,881,520 bytes
- **가공**: mono, onset trim, 9.0 s, 3 ms fade-in, 1.2 s fade-out, peak normalised to 0.88, MP3 80 kbps 44.1 kHz
- **메모**: Pitched by playbackRate: effective base frequency 305 Hz.
- **최종 파일**: samples/bowl_strike.mp3 · 9.0초 · 44100 Hz · 1ch · mp3 · 90,689 bytes (88.6 KB)
- **SHA-256**: `6166e30c97125ccef27c18e894582aa0f12af7dfd541bc8e33eb93419e080f93`

## 3. 실제 자연음 루프

### `nature/water_stream.mp3` — 계곡물 (water) — Mountain stream #1

- **출처**: BigSoundBank — Mountain stream #1 (sound #2754)
- **작성자/저작권자**: Pierre SIBANARCO
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/mountain-stream-1-s2754.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/2754.mp3
- **원본**: 2754.mp3 · 48 kHz stereo · 5:22 · 7,719,200 bytes
- **가공**: 30 s seamless loop (2 s equal-power crossfade), 25 Hz high-pass, RMS-normalised (0.10) with soft limiter, MP3 112 kbps 44.1 kHz stereo
- **메모**: 수(水) · wed_stream 레이어
- **최종 파일**: nature/water_stream.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 420,980 bytes (411.1 KB)
- **SHA-256**: `1a5f82935918abc179728df72a6c7d67f38d231bdba3ae8a96e9ddb2c2e62104`

### `nature/fire_crackle.mp3` — 장작불 (fire) — Fireplace #5

- **출처**: BigSoundBank — Fireplace #5 (sound #2857)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/fireplace-5-s2857.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/2857.mp3
- **원본**: 2857.mp3 · 48 kHz stereo · 0:46 · 1,088,864 bytes
- **가공**: 30 s seamless loop (2 s crossfade), 25 Hz high-pass, RMS-normalised with transient soft limiter, MP3 96 kbps 44.1 kHz stereo
- **메모**: 화(火) · tue_fire 레이어
- **최종 파일**: nature/fire_crackle.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 360,847 bytes (352.4 KB)
- **SHA-256**: `f3cbe9cf738cd1796eb16a0ac420600f08a61173ebad24f31d15e78c79487563`

### `nature/wind_trees.mp3` — 나뭇잎 바람 (wind·trees) — Wind in the Trees

- **출처**: BigSoundBank — Wind in the Trees (sound #0904)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/forest-wind-in-the-trees-s0904.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/0904.mp3
- **원본**: 0904.mp3 · 48 kHz stereo · 3:39 · 8,740,928 bytes
- **가공**: 30 s seamless loop (2 s crossfade), 25 Hz high-pass, RMS-normalised (0.10), MP3 112 kbps 44.1 kHz stereo
- **메모**: 목(木) thu_bamboo·thu_leaves / 토(土) sat_ridge 레이어 (바람 연동 — 바람 3 km/h 미만이면 재생 안 함)
- **최종 파일**: nature/wind_trees.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 420,980 bytes (411.1 KB)
- **SHA-256**: `44dfefa3a6d888c4a0fd156bd32aa6337c0a72153c26ee8f7399a0f67d546e65`

### `nature/night_crickets.mp3` — 밤 풀벌레 (night crickets) — Nocturnal Insects #4

- **출처**: BigSoundBank — Nocturnal Insects #4 (sound #1470)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/nocturnal-insects-4-s1470.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/1470.mp3
- **원본**: 1470.mp3 · 48 kHz stereo · 2:32 · 6,065,508 bytes
- **가공**: 30 s seamless loop (2 s crossfade), 25 Hz high-pass, RMS-normalised (0.10), MP3 112 kbps 44.1 kHz stereo
- **메모**: 월(月) · mon_insects 레이어
- **최종 파일**: nature/night_crickets.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 420,980 bytes (411.1 KB)
- **SHA-256**: `06e48577d9c9d1ebd9779214fac8e1f9e34e1a03b4740850df47e27ea3423af1`

### `nature/dawn_birds.mp3` — 새벽 새소리 (dawn birds) — Birds Waking #4

- **출처**: BigSoundBank — Birds Waking #4 (sound #1906)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/birds-waking-4-s1906.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/1906.mp3
- **원본**: 1906.mp3 · 48 kHz stereo · 6:18 · 15,116,388 bytes
- **가공**: 30 s seamless loop (2 s crossfade), 25 Hz high-pass, RMS-normalised (0.10), MP3 112 kbps 44.1 kHz stereo
- **메모**: 일(日) · sun_birds 레이어
- **최종 파일**: nature/dawn_birds.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 420,980 bytes (411.1 KB)
- **SHA-256**: `5ed002948849900e4bf2d3e072202599f768bca1ac25b441e4a548428d4347c2`

### `nature/rain_soft.mp3` — 비 (rain) — Rain on Puddle

- **출처**: BigSoundBank — Rain on Puddle (sound #1290)
- **작성자/저작권자**: Joseph SARDIN
- **라이선스**: CC0 1.0 Universal (Public Domain Dedication) — https://creativecommons.org/publicdomain/zero/1.0/
- **출처 페이지**: https://bigsoundbank.com/rain-on-puddle-s1290.html
- **원본 파일 URL**: https://bigsoundbank.com/UPLOAD/mp3/1290.mp3
- **원본**: 1290.mp3 · 48 kHz mono · 1:18 · 3,122,148 bytes
- **가공**: 30 s seamless loop (2 s crossfade, dual-mono stereo), 25 Hz high-pass, RMS-normalised with transient soft limiter, MP3 96 kbps 44.1 kHz stereo
- **메모**: 날씨 '비' 공통 베드 (하이브리드 전용)
- **최종 파일**: nature/rain_soft.mp3 · 30.0초 · 44100 Hz · 2ch · mp3 · 360,847 bytes (352.4 KB)
- **SHA-256**: `9fe24749ffa5aaaaf7338b73de1fadc91fcdbbb16b5ce787a238df7fdae6b8fc`

## 라이선스 전문 안내

- **CC0 1.0 (VCSL·VSCO-2-CE·BigSoundBank)**: 저작자가 모든 권리를 포기한 퍼블릭 도메인 헌정. 상업적 이용·수정·재배포에 조건이 없습니다. 작성자 표기는 법적 의무는 아니지만 존중 차원에서 기록합니다.
- **CC BY 4.0 (OpenAIR)**: 저작자(University of York AudioLab) 표기, 라이선스 링크, 변경 여부 표시 조건으로 상업적 이용·수정·재배포가 허용됩니다. 이 문서와 앱의 계산된 소리 결 화면에 작성자를 표기하며, IR은 원본에서 길이를 자르고 페이드·정규화·포맷 변환했습니다.
- 앱 코드와 합성 엔진(v6.2 물리 모델링, Karplus-Strong 현, 모달 금속, 비조화 펄트 피아노 등)은 100% 자체 작성 코드이며 외부 라이브러리·샘플을 사용하지 않습니다.

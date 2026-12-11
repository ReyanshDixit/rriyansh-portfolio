# Portfolio motion intro

The home page opens on a 47.5-second responsive recreation of the supplied HTML reel. The previous welcome is the next section at `/#home`. The stage has separate portrait and landscape layouts; it is not a cropped desktop video. Other routes don't play it.

The visuals autoplay silently, stop at the end card, and pause when out of view. The sound control restarts the reel with the narration. Captions follow the spoken scenes. A reduced-motion preference shows a still introduction instead.

Scene timings and the narration transcript live in `src/components/hero/MotionIntro.tsx`. The delivered narration is original copy with a synthetic voice, rendered offline using [Piper’s LJ Speech voice model](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD), trained on the public-domain [LJ Speech dataset](https://keithito.com/LJ-Speech-Dataset/). The MP3 is loaded only when played. To replace it, match the scene start times or update the scene cues and captions alongside it.

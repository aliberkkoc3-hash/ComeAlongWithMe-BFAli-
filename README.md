# Come Along With Me (BFAli Remake) — FNF V-Slice 0.8.6

A custom mechanic & performance remake of **Come Along With Me** for **Friday Night Funkin' (V-Slice 0.8.6)**, featuring custom **Glitch Notes**, screen tear effects, optimized GLSL shaders for low-end GPUs, and reworked charts.

---

## Download & Installation

1. Go to the **[Releases](https://github.com)** page on the right side of this repository.
2. Download the latest **`.zip`** archive under **Assets**.
3. Extract the folder into your Friday Night Funkin' `mods/` directory:
   ```text
   Friday Night Funkin'/mods/ComeAlongWithMe-BFAli/
   ```
4. Launch the game, open the **Mods** menu, enable **Come Along With Me (BFAli Remake)**, and press **F5** (or restart).

---

## What's New in the BFAli Remake?

* **Custom Glitch Notes (`glitchNote`):**
  * Triggers dynamic **Cyan & Magenta screen tear bars**, camera distortion, chromatic flash effects, and randomized pitch glitch audio.
  * Features synchronized **180° sequential strumline flip animations** on both Player and Opponent strums.
* **Shader & FPS Optimization:**
  * Rebuilt `aberrationCam.frag`, `distort.frag`, and `Pibbified.frag` with early-exit checks and zero-division protection for smooth 60 FPS performance even on integrated GPUs (such as Intel HD Graphics).
* **Ending Cutscene & Visual Fixes:**
  * Fixed late-song fade-out layering (`Beat 604+`) so the ending blackout triggers reliably in Freeplay and Story Mode.
* **Chart Edits:**
  * Rebalanced note placements and integrated custom Glitch Note patterns.

---

## Credits & License

* **BFAli** — Remake, Custom Glitch Notes, Shader Optimization & Chart Edits
* **danypr008** — Original V-Slice Port & Stage Scripts
* **Original Pibby / Come Along With Me Team** — Original Song, Art & Concept

This project preserves the original **Apache-2.0 License**.

// src/loading/animations/timings.js
// Canonical timing constants for the loading sequence storyboard
// All values in seconds.
// 
// Stage storyboard (from reference):
//  01  0.00s  INITIAL STATE      – blank canvas
//  02  0.15s  FIRST SIGNALS      – cluster faint reveal starts
//  03  0.30s  PARTICLES EMERGE   – cluster brightens
//  04  0.50s  CONNECTIONS FORM   – cluster reaches 60% opacity
//  05  0.75s  NETWORK TAKES SHAPE– cluster at full, glow pulses
//  06  1.00s  IDENTITY REVEALS   – logo mark fades in (ghost)
//  07  1.25s  PURPOSE APPEARS    – wordmark fades in + tagline
//  08  1.50s  COMPLETE FORM      – subtitle line appears
//  09  1.80s  PEAK STATE         – everything settles, subtle breathe

export const DESKTOP = {
  totalDuration: 2200,  // ms before dismiss starts
  stages: {
    initialState:      0.00,
    firstSignals:      0.15,
    particlesEmerge:   0.30,
    connectionsForm:   0.50,
    networkTakesShape: 0.75,
    identityReveals:   1.00,
    purposeAppears:    1.25,
    completeForm:      1.50,
    peakState:         1.80,
  },
  dismissFade: 0.5, // seconds for fade-out
};

export const TABLET = {
  totalDuration: 1900,
  stages: {
    initialState:      0.00,
    firstSignals:      0.12,
    particlesEmerge:   0.25,
    connectionsForm:   0.42,
    networkTakesShape: 0.62,
    identityReveals:   0.85,
    purposeAppears:    1.05,
    completeForm:      1.28,
    peakState:         1.55,
  },
  dismissFade: 0.45,
};

export const MOBILE = {
  totalDuration: 1600,
  stages: {
    initialState:      0.00,
    firstSignals:      0.10,
    particlesEmerge:   0.20,
    connectionsForm:   0.35,
    networkTakesShape: 0.52,
    identityReveals:   0.72,
    purposeAppears:    0.90,
    completeForm:      1.10,
    peakState:         1.35,
  },
  dismissFade: 0.4,
};

/**
 * Returns the correct timing config for the current viewport.
 */
export function getTimings() {
  const w = window.innerWidth;
  if (w >= 1024) return DESKTOP;
  if (w >= 640)  return TABLET;
  return MOBILE;
}

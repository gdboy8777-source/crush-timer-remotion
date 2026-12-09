import type {Face, Pose} from '../components/Character';
import type {Cam} from '../components/Camera';
import type {Overlay} from '../components/Overlays';

/**
 * STORYBOARD — reverse-engineered shot list of the reference video (13:44).
 * Every entry = one camera shot: start time (seconds), environment, camera move,
 * cast (character id, head position, scale, expression, pose), golden orbs + timers, FX, overlays.
 * To make a NEW video, copy this file and swap the shots + subtitles.
 */
export type EnvId =
  | 'cafeteria' | 'hallway' | 'library' | 'lecture' | 'classroom'
  | 'auditorium' | 'booth' | 'bonfire'
  | 'bus' | 'busExt'
  | 'notebook' | 'phone' | 'portraits' | 'strangers' | 'cafe' | 'lab' | 'showcase';

export interface CastItem {
  c: string; x: number; y: number; s: number;
  face?: Face; pose?: Pose; look?: number; flip?: boolean; talk?: boolean;
  rim?: boolean; blur?: number; opacity?: number; legs?: boolean; tilt?: number;
  orb?: number | true; // true = light only, number = stopwatch start (seconds)
}
export type FxId = 'dust' | 'goldDust' | 'snow' | 'rain' | 'bokeh' | 'goldBokeh' | 'beam' | 'beamWarm';
export type Grade = 'cool' | 'warm' | 'night' | 'gold' | 'dusk';

export interface Shot {
  t: number;
  env: EnvId;
  v?: string;
  cam?: Cam;
  cast?: CastItem[];
  orbs?: [number, number, number, number | null][]; // free orbs: x, y, scale, timer
  over?: Overlay[];
  fx?: FxId[];
  fg?: string;
  grade?: Grade;
  spot?: [number, number, number]; // white stage-spot disc: x, y, radius
  cases?: [number, number, number][]; // guitar case prop: x, y, scale
  cut?: boolean;
}

const K = (c: string, x: number, y: number, s: number, face: Face = 'neutral', o: Partial<CastItem> = {}): CastItem => ({c, x, y, s, face, ...o});
const S = (t: number, env: EnvId, o: Omit<Shot, 't' | 'env'> = {}): Shot => ({t, env, ...o});
const Y = 'you', T = 'tess', CM = 'camille';
const age = (y: number, m: number, d: number, clock: string, x = 960, yy = 300, s = 1): Overlay => ({k: 'age', y, m, d, clock, x, yy, s});
const cite = (text: string): Overlay => ({k: 'cite', text});
const hallCast = (): CastItem[] => [];

export const SHOTS: Shot[] = [
  // ───────── ACT 1 · THE CAFETERIA (0:00–1:02) ─────────
  S(0, 'cafeteria', {cam: 'push', fg: 'cTable', cast: [K(T, 1200, 420, 1.3, 'smirk', {orb: true, look: -0.4}), K('lilac', 380, 560, 0.7, 'flat', {blur: 2, flip: true})], orbs: [[300, 300, 0.45, null]], fx: ['dust']}),
  S(6, 'cafeteria', {cam: 'drift', cast: [K(T, 900, 780, 3.2, 'laugh', {orb: true})], fx: ['dust']}),
  S(9, 'cafeteria', {cam: 'push', cast: [K('lilac', 1000, 470, 1.7, 'smile', {orb: 9}), K('purple', 230, 560, 2.1, 'flat', {blur: 6, flip: true}), K('dark', 1750, 560, 1.9, 'flat', {blur: 7})]}),
  S(13, 'cafeteria', {cam: 'panR', cast: [K('gk', 760, 450, 1.6, 'bored', {orb: 240}), K('braids', 1500, 520, 1.1, 'flat', {blur: 3})], fx: ['dust']}),
  S(16, 'cafeteria', {cam: 'static', cast: [K('boyBlue', 300, 420, 0.95, 'flat'), K('suit', 560, 420, 0.95, 'flat'), K('purple', 820, 420, 0.95, 'flat'), K('grey', 1080, 420, 0.95, 'flat', {orb: 1}), K('boyGreen', 1340, 430, 0.95, 'flat'), K('lilac', 1600, 430, 0.95, 'flat')]}),
  S(20, 'cafeteria', {cam: 'push', cast: [K(Y, 700, 500, 1.8, 'flat', {look: 0.6}), K('glasses', 1500, 560, 1.4, 'flat', {blur: 3})], orbs: [[1400, 240, 0.8, 1]]}),
  S(22, 'cafeteria', {cam: 'drift', fg: 'cTable', cast: [K(Y, 540, 540, 1.5, 'smile', {pose: 'hold'}), K(T, 1260, 540, 1.5, 'smirk', {pose: 'hold', talk: true, orb: true})]}),
  S(27, 'cafeteria', {cam: 'push', cast: [K(CM, 980, 470, 1.7, 'smile', {orb: 2}), K('lilac', 230, 580, 2.0, 'flat', {blur: 6, flip: true})], fx: ['goldDust']}),
  S(31, 'cafeteria', {cam: 'panL', cast: [K(CM, 1050, 440, 1.5, 'sly', {orb: 0}), K(Y, 380, 520, 1.5, 'flat', {look: 0.8, flip: true})]}),
  S(35, 'cafeteria', {cam: 'push', cast: [K(T, 1000, 760, 3.0, 'sly', {talk: true}), K('boyBlue', 1620, 330, 0.5, 'flat', {orb: 2}), K('purple', 1480, 340, 0.5, 'flat')], over: [age(3, 2, 11, '15:26:35', 1400, 170, 0.95)]}),
  S(38, 'cafeteria', {cam: 'drift', cast: [K(T, 1100, 540, 1.7, 'smirk', {talk: true, pose: 'cross'}), K(Y, 300, 640, 2.4, 'flat', {blur: 5, flip: true})], fx: ['dust']}),
  S(42, 'cafeteria', {v: 'high', cam: 'pull', cast: [K(Y, 960, 860, 0.5, 'flat', {legs: false})], fx: ['goldDust'], orbs: [[400, 420, 0.5, null], [1500, 430, 0.5, null], [1100, 520, 0.4, null]]}),
  S(48, 'cafeteria', {cam: 'pull', fg: 'cTable', cast: [K(Y, 520, 580, 1.25, 'flat', {pose: 'hold'}), K(T, 920, 600, 1.2, 'smirk', {orb: true}), K('redhead', 1500, 760, 2.0, 'flat', {blur: 7}), K('boyBlue', 1780, 700, 1.9, 'flat', {blur: 7})], over: [age(3, 2, 11, '15:26:48', 700, 250, 0.55)]}),
  S(51, 'cafeteria', {cam: 'push', fg: 'cTable', grade: 'night', cast: [K(Y, 620, 640, 0.9, 'flat'), K(T, 900, 650, 0.85, 'smirk')], over: [{k: 'title', lines: ['WHAT IF YOU COULD SEE', 'WHO FINDS YOU ATTRACTIVE…'], hl: 'ATTRACTIVE', yy: 360}], fx: ['goldDust']}),
  S(60, 'cafeteria', {cam: 'drift', fg: 'cTable', cast: [K(Y, 740, 560, 1.15, 'smirk'), K(T, 1120, 560, 1.15, 'flat', {talk: true, orb: true})], orbs: [[420, 340, 0.55, null], [1500, 360, 0.55, null]]}),
  S(64, 'cafeteria', {cam: 'push', cast: [K(Y, 1250, 740, 3.0, 'smirk', {pose: 'point'}), K(T, 150, 600, 1.5, 'flat', {blur: 6})]}),
  S(72, 'cafeteria', {cam: 'static', fg: 'cTable', cast: [K(Y, 560, 700, 2.6, 'surprise', {talk: true}), K(T, 1400, 700, 2.3, 'flat', {look: -0.4, orb: true})], fx: ['dust']}),
  S(77, 'cafeteria', {cam: 'push', cast: [K(T, 930, 720, 3.0, 'smirk', {pose: 'cross', talk: true})], over: [age(3, 2, 11, '15:27:18', 880, 90, 0.8)]}),
  S(83, 'cafeteria', {cam: 'drift', fg: 'cTable', cast: [K('boyBlue', 420, 640, 2.5, 'smile', {flip: true, orb: true}), K('lilac', 1250, 540, 1.7, 'smile', {orb: 7}), K(Y, 1560, 560, 1.4, 'flat', {blur: 3})], over: [cite('University of Kansas, 2014')]}),
  S(90, 'cafeteria', {cam: 'push', fg: 'cTable', cast: [K(Y, 560, 520, 1.8, 'smirk', {talk: true}), K(T, 1340, 520, 1.8, 'smile', {orb: true})]}),

  // ───────── ACT 2 · THE 310 BUS & THE WINTER SHOWCASE MEMORY (1:36–2:20) ─────────
  S(96, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K(T, 700, 640, 2.7, 'sleep', {tilt: -7}), K(Y, 1260, 620, 2.7, 'bored')], fx: ['dust']}),
  S(101, 'bus', {v: 'night', cam: 'push', grade: 'night', cast: [K(Y, 600, 740, 2.2, 'flat', {look: -0.5}), K(T, 1280, 770, 2.2, 'sleep', {tilt: -10, orb: true})], fx: ['snow']}),
  S(108, 'bus', {v: 'night', cam: 'static', grade: 'night', cast: [K(Y, 520, 770, 2.4, 'flat'), K(T, 1300, 740, 2.4, 'sleep', {tilt: -8})], over: [age(3, 2, 11, '18:34:17', 960, 330, 1.15)], fx: ['snow']}),
  S(114, 'bus', {v: 'night', cam: 'panL', grade: 'night', cast: [K(T, 1500, 800, 2.3, 'sleep'), K(Y, 1780, 820, 2.4, 'flat', {look: -0.6})], orbs: [[1400, 220, 0.9, null]], fx: ['snow', 'goldBokeh']}),
  S(120, 'auditorium', {v: 'house', cam: 'panL', grade: 'night', cast: [K(T, 1500, 900, 2.4, 'sleep'), K(Y, 1800, 920, 2.4, 'flat')], fx: ['snow']}),
  S(126, 'auditorium', {v: 'house', cam: 'push', grade: 'night', cast: [K(Y, 760, 560, 1.4, 'smile', {rim: true}), K('glasses', 1080, 580, 1.25, 'smile'), K('boyGreen', 1360, 610, 1.15, 'smile')], fx: ['snow']}),
  S(132, 'showcase', {cam: 'pushFast', grade: 'night', cast: [K(T, 960, 640, 0.95, 'sing', {talk: true, rim: true})], fx: ['snow']}),

  // ───────── ACT 3 · THE HALLWAY, THE NOTEBOOK, THE RULES (2:18–3:58) ─────────
  S(138, 'hallway', {cam: 'push', cast: [K('gk', 560, 330, 1.05, 'bored', {orb: true}), K(Y, 1000, 340, 0.95, 'smile'), K(T, 1230, 360, 0.9, 'smile', {flip: true}), K('boyGreen', 1480, 330, 1.0, 'flat')]}),
  S(144, 'hallway', {cam: 'push', cast: [K('glasses', 880, 540, 1.9, 'smile', {orb: 41})]}),
  S(150, 'cafeteria', {cam: 'drift', fg: 'cTable', cast: [K(Y, 650, 470, 1.5, 'laugh', {pose: 'hold', talk: true}), K('boyGreen', 1330, 520, 1.4, 'smile', {orb: true}), K('lilac', 300, 480, 0.8, 'flat', {flip: true})]}),
  S(156, 'hallway', {cam: 'push', cast: [K(CM, 820, 520, 1.9, 'smirk', {orb: 3}), K('boyBlue', 1280, 330, 0.7, 'flat'), K('purple', 1360, 340, 0.7, 'flat')]}),
  S(162, 'hallway', {cam: 'drift', grade: 'warm', cast: [K(Y, 1450, 680, 3.0, 'smirk', {pose: 'point', talk: true}), K('boyBlue', 560, 540, 0.9, 'flat', {blur: 5})]}),
  S(168, 'cafeteria', {cam: 'panR', cast: [K(T, 860, 600, 2.3, 'bored', {orb: true}), K('boyBlue', 1520, 640, 1.8, 'flat', {blur: 4}), K('lilac', 1180, 540, 0.9, 'flat', {blur: 3})]}),
  S(174, 'notebook', {v: 'cols', cam: 'pull', fx: ['dust']}),
  S(180, 'cafeteria', {cam: 'push', cast: [K('suit', 400, 480, 1.6, 'smirk', {orb: true}), K(Y, 1050, 450, 1.5, 'surprise'), K('dark', 1480, 450, 1.6, 'flat', {orb: true})], fx: ['goldDust']}),
  S(186, 'cafeteria', {cam: 'push', cast: [K('trevor', 900, 700, 3.0, 'smile', {orb: true}), K('lilac', 200, 640, 1.6, 'flat', {blur: 6})]}),
  S(192, 'cafeteria', {cam: 'drift', cast: [K(T, 620, 640, 2.5, 'sly', {orb: true}), K('lilac', 1420, 520, 1.5, 'flat', {blur: 3, flip: true}), K('braids', 1700, 520, 1.3, 'smile', {blur: 3})]}),
  S(198, 'lab', {cam: 'push', grade: 'warm', cast: [K('prof', 700, 520, 1.1, 'flat', {look: -0.5, legs: false})], over: [cite('Princeton University, 2006')]}),
  S(204, 'cafeteria', {cam: 'pull', fg: 'cTable', cast: [K(T, 560, 600, 2.4, 'bored'), K('braids', 1370, 540, 1.6, 'smile', {orb: true, flip: true})]}),
  S(210, 'library', {cam: 'push', grade: 'warm', cast: [K('boyBlue', 640, 400, 0.85, 'bored', {legs: false}), K(Y, 1180, 410, 1.0, 'flat', {legs: false, look: -0.4})], over: [{k: 'dots', n: 1, of: 15}]}),
  S(216, 'library', {cam: 'drift', grade: 'warm', cast: [K('braids', 1500, 560, 2.5, 'smile', {flip: true, look: -1, orb: true}), K(Y, 420, 480, 0.8, 'flat', {legs: false})], over: [{k: 'dots', n: 4, of: 15}]}),
  S(222, 'library', {v: 'stacks', cam: 'push', grade: 'warm', cast: [K('boyBlue', 900, 540, 1.7, 'flat', {orb: 5, pose: 'point'})]}),
  S(228, 'lecture', {cam: 'pull', cast: [K('prof', 960, 300, 0.42, 'flat', {legs: false})], orbs: [[1040, 560, 0.55, null]], over: [cite('Moreland & Beach, 1992')]}),
  S(234, 'portraits', {v: 'ladder', cam: 'push', over: [cite('Moreland & Beach, 1992')], cast: [K('dark', 150, 1000, 2.4, 'flat', {blur: 3}), K('redhead', 1800, 1000, 2.4, 'flat', {blur: 3})]}),
  S(240, 'phone', {cam: 'push'}),
  S(246, 'hallway', {v: 'glass', cam: 'drift', cast: [K('guyPlaid', 470, 380, 1.25, 'bored'), K(T, 1260, 390, 1.0, 'smirk', {orb: true})]}),
  S(252, 'hallway', {v: 'glass', cam: 'push', cast: [K(Y, 360, 780, 2.6, 'flat', {blur: 3, flip: true}), K(CM, 1250, 440, 1.0, 'smile', {orb: true}), K('braids', 980, 430, 0.85, 'smile', {orb: true}), K('grey', 1500, 430, 0.9, 'flat', {orb: true}), K('boyGreen', 760, 440, 0.8, 'flat')], fx: ['goldDust']}),
  S(258, 'phone', {cam: 'pull', over: [cite('RETRACTED, 2020')]}),
  S(260, 'hallway', {cam: 'push', cast: [K(CM, 760, 520, 1.9, 'smile', {orb: 8}), K('glasses', 1200, 540, 1.6, 'smile', {orb: true})], cases: [[200, 900, 1.2]]}),
  S(264, 'hallway', {cam: 'push', cast: [K(Y, 860, 350, 1.15, 'smile', {pose: 'pocket'}), K('lilac', 1280, 480, 0.5, 'flat', {orb: true})], cases: [[600, 930, 1.3]]}),
  S(270, 'hallway', {cam: 'drift', cast: [K(Y, 1450, 540, 1.9, 'smile'), K('redhead', 900, 430, 0.85, 'flat', {orb: true}), K(T, 650, 420, 0.7, 'smirk', {orb: true})], cases: [[1100, 1000, 1.4]]}),
  S(276, 'hallway', {cam: 'pull', cast: [K(Y, 960, 450, 0.5, 'flat'), K('lilac', 480, 400, 0.95, 'flat', {orb: true}), K('dark', 1500, 400, 0.95, 'flat', {orb: true})]}),
  S(282, 'hallway', {cam: 'static', cast: [K(Y, 650, 400, 1.15, 'smirk', {pose: 'pocket'}), K('boyGreen', 1080, 400, 1.0, 'flat', {orb: true}), K('grey', 1330, 410, 1.0, 'flat')], cases: [[430, 960, 1.4]]}),
  S(288, 'hallway', {v: 'glass', cam: 'push', cast: [K(CM, 1300, 520, 1.7, 'smile', {orb: 3}), K('boyBlue', 860, 440, 0.9, 'flat', {opacity: 0.55}), K('braids', 640, 450, 0.85, 'flat', {opacity: 0.4})]}),
  S(294, 'bonfire', {cam: 'drift', grade: 'night', orbs: [[200, 330, 0.55, null], [460, 330, 0.5, null], [700, 330, 0.5, null], [900, 330, 0.5, null], [1160, 330, 0.5, null], [1400, 330, 0.5, null], [1640, 330, 0.5, null]], fx: ['dust', 'goldDust'], over: [cite('Eastwick & Hunt, 2014')]}),
  S(300, 'portraits', {v: 'three', cam: 'pull', grade: 'night', over: [cite('Eastwick & Hunt, 2014')], cast: [K('dark', 150, 1000, 2.4, 'flat', {blur: 2}), K('lilac', 560, 1050, 2.5, 'flat', {blur: 2}), K('grey', 1300, 1050, 2.5, 'flat', {blur: 2}), K('redhead', 1760, 1000, 2.4, 'flat', {blur: 2})]}),
  S(306, 'cafe', {cam: 'drift', grade: 'warm', fg: 'cafeTable', cast: [K('boyBlue', 640, 560, 1.4, 'smile', {pose: 'hold'}), K('purple', 1280, 560, 1.4, 'smile', {pose: 'hold'})], over: [cite('Place et al., 2010')]}),
  S(312, 'notebook', {v: 'fan', cam: 'push', fx: ['dust']}),
  S(318, 'auditorium', {v: 'empty', cam: 'push', grade: 'night', fx: ['dust']}),
  S(324, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 960, 430, 0.95, 'flat', {legs: false, rim: true})], fx: ['dust']}),
  S(330, 'hallway', {v: 'dark', cam: 'drift', grade: 'night', cast: [K(T, 360, 480, 0.75, 'flat', {orb: true}), K(Y, 930, 470, 1.35, 'smile'), K(CM, 1380, 510, 1.7, 'smirk')], cases: [[740, 980, 1.3]]}),
  S(336, 'hallway', {v: 'dark', cam: 'push', grade: 'night', cast: [K(T, 250, 620, 0.62, 'flat', {blur: 2}), K(Y, 740, 520, 2.0, 'smile'), K(CM, 1370, 570, 2.4, 'smile', {orb: 30})]}),
  S(342, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 920, 570, 2.0, 'smirk', {pose: 'hold', rim: true})]}),
  S(348, 'auditorium', {v: 'stage', cam: 'drift', grade: 'night', cast: [K(Y, 1100, -60, 3.2, 'flat', {pose: 'guitar', rim: true})]}),
  S(354, 'auditorium', {v: 'spot', cam: 'push', grade: 'night', cast: [K(Y, 960, 560, 1.5, 'sad', {rim: true})], fx: ['dust', 'beam']}),
  S(360, 'booth', {cam: 'panR', grade: 'night', cast: [K(Y, 440, 540, 1.1, 'flat', {legs: false, rim: true}), K(T, 1320, 520, 1.1, 'smirk', {legs: false, pose: 'write', rim: true})], fx: ['goldDust']}),
  S(366, 'booth', {cam: 'drift', grade: 'night', cast: [K(T, 1250, 120, 3.0, 'flat', {pose: 'point', rim: true})]}),
  S(372, 'auditorium', {v: 'stage', cam: 'tiltDown', grade: 'night', cast: [K(Y, 1000, -330, 2.4, 'flat')], cases: [[760, 820, 1.7]]}),
  S(378, 'notebook', {v: 'cue', cam: 'push'}),
  S(384, 'booth', {cam: 'push', grade: 'night', cast: [K(Y, 520, 580, 2.0, 'smirk', {pose: 'write', rim: true, talk: true}), K(T, 1400, 560, 1.8, 'flat', {rim: true})]}),
  S(390, 'auditorium', {v: 'screen', cam: 'pushFast', grade: 'night', cast: [K(T, 960, 400, 0.38, 'sing', {rim: true, legs: false})], fx: ['snow']}),
  S(396, 'booth', {cam: 'drift', grade: 'night', cast: [K(Y, 780, 520, 1.7, 'bored', {rim: true}), K(T, 1330, 540, 1.6, 'smirk', {rim: true})]}),
  S(402, 'booth', {v: 'beam', cam: 'panL', grade: 'night', cast: [K(T, 420, 760, 3.3, 'flat', {blur: 7, rim: true})], fx: ['beam', 'dust']}),
  S(408, 'booth', {v: 'beam', cam: 'push', grade: 'night', cast: [K(Y, 1250, 660, 2.8, 'bored', {rim: true})], fx: ['bokeh', 'beam']}),
  S(414, 'auditorium', {v: 'stage', cam: 'push', grade: 'night', cast: [K(Y, 960, 735, 0.28, 'sad', {pose: 'guitar', legs: false})]}),
  S(420, 'auditorium', {v: 'spot', cam: 'push', grade: 'night', spot: [960, 330, 270], cast: [K(Y, 960, 520, 0.95, 'sad', {pose: 'guitar', rim: true})], fx: ['dust']}),
  S(426, 'auditorium', {v: 'house', cam: 'pushFast', grade: 'night', cast: [K(CM, 1060, 640, 0.9, 'smile', {orb: true, legs: false})], fx: ['dust']}),
  S(432, 'auditorium', {v: 'house', cam: 'pushFast', grade: 'night', cast: [K('glasses', 560, 760, 2.3, 'laugh', {blur: 4, legs: false}), K('braids', 1000, 700, 2.4, 'smile', {orb: true, legs: false}), K('boyBlue', 1450, 760, 2.3, 'smile', {blur: 3, legs: false})], fx: ['goldDust']}),
  S(438, 'auditorium', {v: 'spot', cam: 'push', grade: 'night', spot: [960, 520, 400], cast: [K(Y, 960, 800, 1.8, 'sad', {orb: true})], fx: ['dust']}),
  S(444, 'auditorium', {v: 'spot', cam: 'pull', grade: 'night', spot: [1000, 740, 110], cast: [K(Y, 1000, 760, 0.28, 'sad', {pose: 'guitar', legs: false})], fx: ['beam', 'dust']}),
  S(450, 'auditorium', {v: 'gold', cam: 'pull', grade: 'gold', fx: ['goldDust', 'goldBokeh']}),
  S(456, 'auditorium', {v: 'gold', cam: 'push', grade: 'gold', cast: [K(CM, 1000, 700, 2.3, 'laugh', {orb: 33, legs: false}), K('lilac', 300, 800, 2.2, 'smile', {blur: 6, legs: false}), K('dark', 1740, 800, 2.2, 'smile', {blur: 6, legs: false})], fx: ['goldDust']}),
  S(462, 'auditorium', {v: 'gold', cam: 'drift', grade: 'gold', fx: ['goldDust']}),
  S(468, 'booth', {cam: 'static', grade: 'night', cast: [K(T, 960, 500, 1.2, 'flat', {legs: false, rim: true})], over: [age(3, 4, 9, '18:10:12', 960, 330, 1.0)]}),

  // ───────── ACT 4 · THE LIGHT GOES OUT / PROM / SPRING (7:54–10:46) ─────────
  S(474, 'hallway', {v: 'stairs', cam: 'push', grade: 'night', cast: [K(Y, 1000, 400, 0.75, 'flat')], fx: ['dust']}),
  S(480, 'booth', {v: 'beam', cam: 'pull', grade: 'night', fx: ['dust']}),
  S(486, 'hallway', {v: 'glass', cam: 'push', cast: [K(Y, 820, 860, 2.2, 'flat', {flip: false})], fx: ['goldDust'], orbs: [[1020, 420, 0.5, null]]}),
  S(492, 'hallway', {cam: 'push', cast: [K('purple', 700, 520, 1.5, 'flat'), K(Y, 990, 430, 0.95, 'flat'), K('dark', 1450, 540, 1.5, 'flat'), K('braids', 860, 420, 0.8, 'smile'), K('boyGreen', 1160, 420, 0.8, 'flat')]}),
  S(498, 'cafeteria', {cam: 'drift', fg: 'cTable', cast: [K(Y, 560, 480, 1.8, 'bored'), K(CM, 1340, 480, 1.8, 'laugh', {orb: true}), K('suit', 1750, 600, 1.6, 'flat', {blur: 5})]}),
  S(504, 'notebook', {v: 'prom', cam: 'push'}),
  S(510, 'hallway', {cam: 'push', cast: [K('braids', 880, 430, 1.3, 'smile', {orb: true}), K('boyGreen', 1150, 420, 1.2, 'smile'), K('lilac', 640, 440, 1.2, 'smile', {orb: true}), K('dark', 1500, 420, 1.1, 'flat')]}),
  S(516, 'hallway', {cam: 'push', cast: [K(CM, 1100, 520, 1.8, 'smile', {orb: 432}), K('redhead', 560, 480, 1.1, 'flat', {orb: true}), K('lilac', 280, 480, 1.1, 'smile', {blur: 3})], cases: [[300, 980, 1.2]]}),
  S(522, 'hallway', {cam: 'drift', cast: [K(CM, 520, 560, 2.0, 'smirk', {look: 0.6}), K(Y, 1560, 520, 1.6, 'bored', {flip: true})], cases: [[1760, 1000, 1.4]]}),
  S(528, 'hallway', {cam: 'push', cast: [K(CM, 640, 660, 2.8, 'laugh', {orb: 1138}), K('boyBlue', 1300, 450, 0.9, 'flat'), K('grey', 1480, 450, 0.9, 'flat')]}),
  S(534, 'hallway', {cam: 'pull', cast: [K(CM, 700, 640, 2.6, 'smirk'), K('redhead', 1250, 430, 0.6, 'flat'), K('grey', 1500, 430, 0.6, 'flat')]}),
  S(540, 'hallway', {cam: 'push', cast: [K(CM, 830, 650, 3.2, 'smirk', {orb: true}), K('boyGreen', 1650, 560, 1.2, 'flat', {blur: 5})]}),
  S(546, 'cafeteria', {cam: 'panL', cast: [K('braids', 1300, 580, 2.4, 'bored', {orb: true}), K('glasses', 200, 620, 1.2, 'flat', {blur: 4, flip: true})], fx: ['goldDust']}),
  S(552, 'hallway', {cam: 'pull', cast: [K('dark', 700, 440, 0.95, 'flat'), K('grey', 1120, 430, 0.85, 'flat'), K('boyGreen', 1400, 700, 2.3, 'flat', {blur: 6})]}),
  S(558, 'hallway', {cam: 'push', grade: 'warm', cast: [K(Y, 960, 700, 2.6, 'bored')]}),
  S(564, 'notebook', {v: 'crossed', cam: 'push'}),
  S(570, 'library', {cam: 'push', grade: 'warm', cast: [K(Y, 740, 540, 1.3, 'bored', {legs: false}), K(T, 1240, 540, 1.3, 'flat', {legs: false})], over: [{k: 'dots', n: 10, of: 15}]}),
  S(576, 'library', {cam: 'drift', grade: 'warm', cast: [K(T, 1040, 640, 2.6, 'flat'), K(Y, 130, 560, 2.0, 'flat', {blur: 6})]}),
  S(582, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K('dark', 500, 640, 2.4, 'flat', {flip: true}), K('glasses', 1220, 660, 2.2, 'laugh'), K('suit', 1750, 700, 1.9, 'flat', {blur: 3})], over: [cite('Eastwick & Hunt, 2014')]}),
  S(588, 'busExt', {v: 'stop', cam: 'push', grade: 'dusk', cast: [K(Y, 1020, 660, 0.55, 'flat')]}),
  S(594, 'busExt', {v: 'stop', cam: 'drift', grade: 'dusk', cast: [K(Y, 640, 560, 1.8, 'bored'), K(T, 1330, 600, 1.7, 'flat')]}),
  S(600, 'busExt', {v: 'side', cam: 'push', grade: 'dusk', cast: [K(T, 900, 700, 3.0, 'smirk')]}),
  S(606, 'busExt', {v: 'side', cam: 'panR', grade: 'dusk', cast: []}),
  S(612, 'notebook', {v: 'blur', cam: 'push', fx: ['dust']}),
  S(618, 'strangers', {cam: 'panR', grade: 'night', over: [cite('Stinson, Cameron & Hoplock, 2021')], fx: ['dust']}),
  S(624, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K(Y, 760, 620, 2.4, 'bored', {look: 0.7})]}),
  S(630, 'bus', {v: 'dusk', cam: 'push', grade: 'dusk', cast: [K(Y, 960, 740, 3.8, 'bored')]}),
  S(636, 'notebook', {v: 'tess', cam: 'push'}),
  S(642, 'notebook', {v: 'eye', cam: 'drift'}),
  S(648, 'auditorium', {v: 'stage', cam: 'push', grade: 'night', cast: [K(T, 960, 730, 0.32, 'flat', {legs: false})]}),
  S(654, 'auditorium', {v: 'spot', cam: 'static', grade: 'night', spot: [960, 480, 300], cast: [K('purple', 960, 540, 1.15, 'smile', {pose: 'wave', rim: true})]}),
  S(660, 'auditorium', {v: 'spot', cam: 'drift', grade: 'night', spot: [1330, 520, 170], cast: [K('redhead', 1330, 540, 0.9, 'smile', {pose: 'wave', rim: true})]}),
  S(666, 'auditorium', {v: 'spot', cam: 'static', grade: 'night', spot: [1330, 500, 180], cast: [K(Y, 1330, 520, 0.9, 'sad', {pose: 'guitar', rim: true})], fx: ['dust']}),
  S(672, 'busExt', {v: 'street', cam: 'push', grade: 'dusk', cast: [K(Y, 760, 560, 0.9, 'flat', {pose: 'pocket'})]}),
  S(678, 'booth', {cam: 'drift', grade: 'night', cast: [K(Y, 900, 500, 1.9, 'bored', {pose: 'point', rim: true})], fx: ['dust']}),
  S(684, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 1100, 560, 2.2, 'sly', {rim: true})]}),
  S(690, 'booth', {v: 'beam', cam: 'push', grade: 'night', cast: [K(T, 1100, 560, 2.2, 'flat', {rim: true})], fx: ['beam']}),
  S(696, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K(T, 660, 650, 2.7, 'sleep', {tilt: -8}), K(Y, 1260, 640, 2.7, 'bored')]}),
  S(702, 'hallway', {cam: 'push', cast: [K('boyBlue', 580, 460, 1.4, 'sleep'), K(Y, 1180, 400, 1.1, 'flat', {pose: 'pocket', orb: true})], cases: [[840, 960, 1.3]]}),
  S(708, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 1250, 540, 1.0, 'flat', {legs: false, rim: true}), K(Y, 640, 560, 0.2, 'sad', {legs: false})]}),
  S(714, 'auditorium', {v: 'spot', cam: 'pushFast', grade: 'night', spot: [960, 520, 400], cast: [K(Y, 960, 790, 1.7, 'bored', {orb: true})], fx: ['dust']}),
  S(720, 'booth', {cam: 'drift', grade: 'night', cast: [K(T, 780, 570, 2.1, 'flat', {rim: true})], fx: ['goldDust']}),
  S(726, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 860, 670, 3.1, 'smirk', {rim: true})]}),
  S(732, 'booth', {cam: 'push', grade: 'night', cast: [K(T, 940, 660, 3.0, 'smile', {rim: true})]}),
  S(738, 'hallway', {v: 'dark', cam: 'push', grade: 'night', cast: [K(Y, 980, 440, 0.65, 'smirk', {pose: 'pocket'})], cases: [[880, 710, 0.8]]}),
  S(744, 'classroom', {cam: 'push', grade: 'cool'}),
  S(750, 'hallway', {cam: 'drift', cast: [K(Y, 980, 540, 1.9, 'flat', {pose: 'pocket'})], orbs: [[560, 420, 0.45, null], [640, 410, 0.45, null]]}),

  // ───────── ACT 5 · THE LAST BUS (12:36–13:43) ─────────
  S(756, 'busExt', {v: 'side', cam: 'push', grade: 'dusk', orbs: [[960, 180, 0.8, null]], fx: ['rain']}),
  S(762, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K(T, 380, 650, 2.5, 'smile'), K(Y, 1050, 630, 2.6, 'smirk'), K('blonde', 1700, 680, 1.9, 'smile')]}),
  S(768, 'bus', {v: 'night', cam: 'static', grade: 'dusk', over: [{k: 'big', lines: ['0 YEARS', '0 MONTHS', '0 DAYS']}], fx: ['goldBokeh']}),
  S(774, 'bus', {v: 'night', cam: 'push', grade: 'night', cast: [K(T, 660, 650, 2.2, 'smile', {pose: 'point'}), K(Y, 1140, 650, 2.2, 'surprise')], over: [cite('ANDROMEDA')], fx: ['snow']}),
  S(780, 'bus', {v: 'night', cam: 'pull', grade: 'night', cast: [K(T, 820, 700, 1.9, 'smile'), K(Y, 1160, 720, 1.9, 'smile')], fx: ['snow']}),
  S(786, 'bus', {v: 'dusk', cam: 'drift', grade: 'dusk', cast: [K(T, 1200, 700, 2.1, 'sad', {opacity: 0.55})], fx: ['rain']}),
  S(792, 'bus', {v: 'night', cam: 'push', grade: 'night', cast: [K(T, 1000, 700, 3.4, 'flat')], fx: ['rain', 'bokeh']}),
  S(798, 'bus', {v: 'night', cam: 'drift', grade: 'night', cast: [K(T, 560, 650, 2.4, 'smirk'), K(Y, 1130, 630, 2.6, 'bored'), K('blonde', 1650, 690, 1.9, 'smile')], fx: ['rain']}),
  S(804, 'bus', {v: 'night', cam: 'push', grade: 'night', cast: [K(T, 960, 740, 2.4, 'smirk', {orb: 3}), K(Y, 1720, 760, 2.4, 'smile'), K('dark', 180, 760, 1.9, 'flat', {opacity: 0.5})], fx: ['rain']}),
  S(810, 'busExt', {v: 'rain', cam: 'pull', grade: 'dusk', fx: ['rain']}),
  S(816, 'busExt', {v: 'final', cam: 'static', grade: 'dusk', cast: [K(Y, 300, 840, 0.42, 'flat', {orb: true}), K(T, 690, 850, 0.4, 'smirk', {orb: 11, flip: true})], fx: ['rain', 'goldDust'], over: [age(2, 8, 7, '19:56:11', 300, 600, 0.55), {k: 'ask', lines: ['DO YOU TELL THEM?', 'OR DO YOU SAY,', '"NOT YOU, OBVIOUSLY"?']}]}),
];

export const END_SEC = 826;
export const _hc = hallCast;

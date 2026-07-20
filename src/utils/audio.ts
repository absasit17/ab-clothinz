/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class BoutiqueAmbientSynth {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private active = false;
  private chordIndex = 0;
  private intervalId: any = null;

  // Pentatonic/Minor luxury boutique lush chords:
  // C minor 9 (C, Eb, G, Bb, D), F minor 9 (F, Ab, C, Eb, G), Bb major 9 (Bb, D, F, A, C)
  private chords = [
    [130.81, 155.56, 196.00, 233.08, 293.66], // Cm9 (warm foundation)
    [174.61, 207.65, 261.63, 311.13, 392.00], // Fm9 (mysterious swell)
    [116.54, 146.83, 174.61, 220.00, 261.63], // Bb9 (ethereal layout)
    [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9 (cinematic close)
  ];

  start() {
    if (this.active) return;
    this.active = true;

    // Support standard or Safari context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Main volume gain
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
    this.gainNode.gain.linearRampToValueAtTime(0.22, this.ctx.currentTime + 3.0); // Smooth fade in

    // Warm analog lowpass filter
    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(400, this.ctx.currentTime);

    // Luxury stereo delay echo
    this.delayNode = this.ctx.createDelay(2.0);
    this.delayNode.delayTime.setValueAtTime(0.75, this.ctx.currentTime);
    const delayGain = this.ctx.createGain();
    delayGain.gain.setValueAtTime(0.35, this.ctx.currentTime);

    // Delay loop feedback
    this.delayNode.connect(delayGain);
    delayGain.connect(this.delayNode);

    // Synthesizer master routing
    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(this.ctx.destination);
    
    // Send to space delay
    this.filterNode.connect(this.delayNode);
    this.delayNode.connect(this.gainNode);

    // Begin chord sequence loop
    this.playChord();
    this.intervalId = setInterval(() => {
      if (!this.active) return;
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      this.playChord();
    }, 7500);
  }

  private playChord() {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    // Sweeping spotlight filter envelope
    const filterFreq = 320 + Math.random() * 380;
    this.filterNode.frequency.exponentialRampToValueAtTime(filterFreq, now + 6.0);

    // Retain previous oscillators to crossfade them out
    const oldOscs = [...this.oscillators];
    this.oscillators = [];

    oldOscs.forEach(osc => {
      try {
        osc.stop(now + 3.0);
      } catch (e) {}
    });

    // Swell new chord pad notes
    const freqs = this.chords[this.chordIndex];
    freqs.forEach((freq, index) => {
      if (!this.ctx || !this.filterNode) return;
      
      const osc = this.ctx.createOscillator();
      // Triangle oscillator represents lush, organic physical fabrics
      osc.type = 'triangle';
      // Subtle detune to mimic real warm analog synthesizer circuits
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.4, now);

      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0, now);
      
      // Multi-stage slow swell
      oscGain.gain.linearRampToValueAtTime(0.04 + (index === 0 ? 0.01 : 0), now + 2.8);
      oscGain.gain.setValueAtTime(0.04, now + 5.5);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 8.5);

      osc.connect(oscGain);
      oscGain.connect(this.filterNode);
      osc.start(now);
      this.oscillators.push(osc);
    });
  }

  stop() {
    this.active = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.gainNode && this.ctx) {
      const now = this.ctx.currentTime;
      this.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);
    }
    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      this.oscillators = [];
      if (this.ctx) {
        this.ctx.close();
        this.ctx = null;
      }
    }, 2200);
  }
}

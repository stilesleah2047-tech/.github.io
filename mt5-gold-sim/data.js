// data.js
const API_KEY = "bbdd58b2f68a4e24b5cb5f20e6fd8a9c"; // ← REPLACE THIS!

export class DataEngine {
  constructor() {
    this.delay = 3600; // 1 hour
    this.speed = 1.0;
    this.isPlaying = false;
    this.ticks = [];
    this.currentTickIndex = 0;
    this.onTickCallback = null;
  }

  async load() {
    // Try to load from localStorage first
    const cached = localStorage.getItem('xauusd_ticks');
    if (cached) {
      this.ticks = JSON.parse(cached);
      console.log('Loaded from cache:', this.ticks.length, 'ticks');
    } else {
      await this.fetchRealData();
    }
    this.startPlayback();
  }

  async fetchRealData() {
    try {
      const url = `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=1min&outputsize=5000&apikey=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      
      if (!data.values) throw new Error('No data');
      
      // Convert to ticks (60 per 1-min bar)
      const ticks = [];
      const now = new Date();
      let price = parseFloat(data.values[0].close);
      
      for (const bar of data.values) {
        const barStart = new Date(bar.datetime + 'Z');
        const open = parseFloat(bar.open);
        const high = parseFloat(bar.high);
        const low = parseFloat(bar.low);
        const close = parseFloat(bar.close);
        
        for (let i = 0; i < 60; i++) {
          const fraction = i / 60;
          const base = open + (close - open) * fraction;
          const noise = (Math.random() - 0.5) * (high - low) * 0.3;
          const bid = Math.min(high, Math.max(low, base + noise));
          const ask = bid + 0.3;
          
          const timestamp = new Date(barStart.getTime() + i * 1000);
          ticks.push({ timestamp, bid, ask });
        }
      }
      
      this.ticks = ticks.reverse(); // chronological order
      localStorage.setItem('xauusd_ticks', JSON.stringify(this.ticks));
      console.log('Fetched and cached:', this.ticks.length, 'ticks');
    } catch (err) {
      console.error('Fallback to synthetic data', err);
      this.generateSyntheticData();
    }
  }

  generateSyntheticData() {
    const ticks = [];
    let time = new Date(Date.now() - 14 * 24 * 3600 * 1000); // 14 days ago
    const endTime = new Date();
    let price = 2300;
    
    while (time < endTime) {
      price += (Math.random() - 0.5) * 0.4;
      ticks.push({ timestamp: new Date(time), bid: price, ask: price + 0.3 });
      time = new Date(time.getTime() + 1000);
    }
    
    this.ticks = ticks;
  }

  startPlayback() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.currentTickIndex = this.findStartIndex();
    this.playNextTick();
  }

  findStartIndex() {
    const targetTime = new Date(Date.now() - this.delay * 1000);
    for (let i = 0; i < this.ticks.length; i++) {
      if (this.ticks[i].timestamp >= targetTime) return i;
    }
    return 0;
  }

  playNextTick() {
    if (!this.isPlaying || this.currentTickIndex >= this.ticks.length) return;
    
    const tick = this.ticks[this.currentTickIndex];
    if (this.onTickCallback) this.onTickCallback(tick);
    
    this.currentTickIndex++;
    setTimeout(() => this.playNextTick(), 1000 / this.speed);
  }

  setDelay(seconds) {
    this.delay = seconds;
    if (this.isPlaying) {
      this.isPlaying = false;
      this.startPlayback();
    }
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  subscribe(onTick) {
    this.onTickCallback = onTick;
  }
}
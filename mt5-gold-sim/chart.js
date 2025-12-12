// chart.js
import { createChart } from 'lightweight-charts';

export class ChartManager {
  constructor() {
    this.timeframe = '5'; // M5
    this.candles = [];
    this.chart = null;
    this.candleSeries = null;
  }

  init(container) {
    this.chart = createChart(container, {
      width: container.clientWidth,
      height: 300,
      layout: { backgroundColor: '#000', textColor: '#fff' },
      grid: { vertLines: { color: '#333' }, horzLines: { color: '#333' } },
      crosshair: { mode: 0 },
      rightPriceScale: { borderColor: '#555' },
      timeScale: { borderColor: '#555', timeVisible: true }
    });

    this.candleSeries = this.chart.addCandlestickSeries({
      upColor: '#34c759',
      downColor: '#ff3b30',
      borderVisible: false,
      wickUpColor: '#34c759',
      wickDownColor: '#ff3b30'
    });

    // Handle resize
    window.addEventListener('resize', () => {
      this.chart.applyOptions({ width: container.clientWidth });
    });
  }

  setTimeframe(tf) {
    this.timeframe = tf;
    this.rebuildCandles();
  }

  rebuildCandles() {
    // Convert ticks to candles (simplified)
    const interval = parseInt(this.timeframe) * 60 * 1000; // ms
    const candles = {};
    
    // Assume dataEngine.ticks is available globally or passed
    // In full app, you'd get ticks from DataEngine
    // For demo, use placeholder
    console.log('Rebuild candles for', this.timeframe);
  }

  updateTick(tick) {
    // Update last candle or add new
    document.getElementById('bid').textContent = tick.bid.toFixed(2);
    document.getElementById('time').textContent = new Date(tick.timestamp).toLocaleTimeString();
  }
}
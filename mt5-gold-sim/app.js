// app.js
import { DataEngine } from './data.js';
import { ChartManager } from './chart.js';
import { TradingEngine } from './trading.js';
import { DrawingManager } from './drawings.js';

// DOM Elements
const timeframeSelector = document.getElementById('timeframeSelector');
const delaySelect = document.getElementById('delaySelect');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const buyBtn = document.getElementById('buyBtn');
const sellBtn = document.getElementById('sellBtn');

// Constants
const TIMEFRAMES = ['1', '5', '15', '60', '240']; // minutes
const TIMEFRAME_LABELS = { '1': 'M1', '5': 'M5', '15': 'M15', '60': 'H1', '240': 'H4' };

// Initialize engines
const dataEngine = new DataEngine();
const tradingEngine = new TradingEngine();
const drawingManager = new DrawingManager();
const chartManager = new ChartManager();

// Setup UI
function setupUI() {
  // Timeframe buttons
  timeframeSelector.innerHTML = '';
  TIMEFRAMES.forEach(tf => {
    const btn = document.createElement('button');
    btn.className = 'timeframe-btn';
    btn.textContent = TIMEFRAME_LABELS[tf];
    btn.onclick = () => {
      document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chartManager.setTimeframe(tf);
    };
    if (tf === '5') btn.classList.add('active'); // default
    timeframeSelector.appendChild(btn);
  });

  // Event listeners
  delaySelect.onchange = () => dataEngine.setDelay(parseInt(delaySelect.value));
  speedSlider.oninput = () => {
    const speed = parseFloat(speedSlider.value);
    speedValue.textContent = speed + '×';
    dataEngine.setSpeed(speed);
  };
  
  buyBtn.onclick = () => tradingEngine.openTrade(0.1, 'buy');
  sellBtn.onclick = () => tradingEngine.openTrade(0.1, 'sell');

  // Initial load
  dataEngine.load();
}

// Start
document.addEventListener('DOMContentLoaded', setupUI);
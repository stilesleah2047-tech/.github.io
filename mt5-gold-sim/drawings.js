// drawings.js
export class DrawingManager {
  constructor() {
    this.activeTool = 'pointer';
    this.drawings = [];
    
    // Setup tool buttons
    document.querySelectorAll('.tools button').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.tools button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTool = btn.dataset.tool;
      };
    });
  }
}
// js/ui.js
class UI {
  constructor(){
    this.scoreEl = document.getElementById('score');
    this.levelEl = document.getElementById('level');
    this.livesEl = document.getElementById('lives');
    this.storyPanel = document.getElementById('story-panel');
  }
  setScore(s){ this.scoreEl.textContent = "Puntaje: " + s; }
  setLevel(n){ this.levelEl.textContent = "Nivel: " + n; }
  setLives(n){ this.livesEl.textContent = "Vidas: " + n; }
  showStory(text, time=3500){
    this.storyPanel.classList.remove('hidden');
    this.storyPanel.textContent = text;
    setTimeout(()=> this.storyPanel.classList.add('hidden'), time);
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountdownComponent } from './countdown/countdown';
import { BackgroundComponent } from './background/background';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CountdownComponent, BackgroundComponent],
  template: `
    <background></background>

    <div class="content">
      <h1 class="title"> Hey canım </h1>

      <div class="phrases">
        <p>{{ currentPhrase }}</p>
      </div>

      <countdown [text]="'Time until I see you:'" [meetDate]="meetDate"></countdown>
      <countdown [text]="'(In buket time counting until):'" [meetDate]="buketMeetDate"></countdown>
    </div>
  `,
  styles: [`
    .content {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
      text-shadow: 0 0 10px black;
      font-family: "Comic Sans MS", cursive, sans-serif;
      padding: 20px;
    }

    .title {
      font-size: 3rem;
      margin-bottom: 20px;
    }

    .phrases {
      font-size: 1.6rem;
      margin-bottom: 30px;
      animation: fade 1.5s infinite alternate;
    }

    @keyframes fade {
      0% { opacity: 0.6; }
      100% { opacity: 1; }
    }
  `]
})
export class AppComponent implements OnInit {
  meetDate = new Date('2025-12-09T08:00:00');
  buketMeetDate = new Date('2025-12-08T08:00:00'); 
  phrases = [
    "you + me = 🥵",
    "every second without you is schlecht 😢",
    "pickle juice cocktail for two? 🥒",
    "if you were code, I’d push to your repo 🤓",
    "I miss you as 🌶️ on my pasta aglio e olio",
  ];

  currentPhrase = "";

  ngOnInit() {
    this.pickRandomPhrase();
    setInterval(() => this.pickRandomPhrase(), 4000);
  }

  pickRandomPhrase() {
    this.currentPhrase = this.phrases[Math.floor(Math.random() * this.phrases.length)];
  }
}

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'countdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="countdown">
      <h2>{{ text }}</h2>

      <div class="time">
        <span>{{ time.days }}d</span>
        <span>{{ time.hours }}h</span>
        <span>{{ time.minutes }}m</span>
        <span>{{ time.seconds }}s</span>
      </div>
    </div>
  `,
  styles: [`
    .countdown {
      text-align: center;
      font-size: 2rem;
    }

    .time {
      display: flex;
      gap: 15px;
      margin-top: 10px;
      font-size: 2.5rem;
    }
  `]
})
export class CountdownComponent implements OnInit {
  @Input() meetDate!: Date;
  @Input() text!: string;

  time = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  ngOnInit() {
    this.update();
    setInterval(() => this.update(), 1000);
  }

  update() {
    const now = new Date();
    const diff = this.meetDate.getTime() - now.getTime();

    if (diff <= 0) {
      this.time = { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return;
    }

    this.time = {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  }
}

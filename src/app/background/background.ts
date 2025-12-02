import { Component } from '@angular/core';

@Component({
  selector: 'background',
  standalone: true,
  template: `
    <div class="bg"></div>
  `,
  styles: [`
    .bg {
      position: fixed;
      top: 0; left: 0;
      background-image: url('/assets/cutepic.jpeg');
      width: 100vw;
      height: 100vh;
      background-repeat: repeat;      /* repeat both horizontally & vertically */
      background-size: auto;          /* keep original size of image */
      background-position: top left;  /* start tiling from top-left corner */
      filter: blur(2px) brightness(0.8);
      z-index: -1;
    }
  `]
})
export class BackgroundComponent {}

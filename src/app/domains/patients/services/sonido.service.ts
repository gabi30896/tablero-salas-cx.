import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SonidoService {
  private audio: HTMLAudioElement | null = null;

  playSound(path: string) {
    this.audio = new Audio(path);
    this.audio.play();
  }

  stopSound() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css']
})
export class Hero implements OnInit, OnDestroy {

  roles = [
    'Senior Software Engineer',
    'Full Stack Developer',
    'Backend & Angular Specialist'
  ];

  displayedText = '';
  roleIndex = 0;
  charIndex = 0;
  isDeleting = false;

  private typingInterval: any;
  private pauseCounter = 0;

  ngOnInit() {
    this.startTyping();
  }

  startTyping() {
    if (this.typingInterval) return;

    this.typingInterval = setInterval(() => {
      const current = this.roles[this.roleIndex];

      // pause after full word
      if (!this.isDeleting && this.charIndex === current.length) {
        this.pauseCounter++;
        if (this.pauseCounter > 15) {
          this.isDeleting = true;
          this.pauseCounter = 0;
        }
        return;
      }

      // pause after delete
      if (this.isDeleting && this.charIndex === 0) {
        this.pauseCounter++;
        if (this.pauseCounter > 6) {
          this.isDeleting = false;
          this.roleIndex = (this.roleIndex + 1) % this.roles.length;
          this.pauseCounter = 0;
        }
        return;
      }

      // typing
      if (!this.isDeleting) {
        this.charIndex++;
      } else {
        this.charIndex--;
      }

      this.displayedText = current.slice(0, this.charIndex);

    }, 55);
  }

  ngOnDestroy() {
    clearInterval(this.typingInterval);
  }
}

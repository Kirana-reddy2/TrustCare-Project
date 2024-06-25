import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{
  fullText: string = "Bringing Healthcare Closer with Us...";
  chars: string[];
  displayedChars: string[] = [];
  charIndex: number = 0;

  constructor() {
    this.chars = this.fullText.split('');
  }

  ngOnInit(): void {
    this.showNextChar();
  }

  showNextChar(): void {
    if (this.charIndex < this.chars.length) {
      this.displayedChars.push(this.chars[this.charIndex]);
      this.charIndex++;
      setTimeout(() => this.showNextChar(), 70); // Adjust the speed as needed
    }
  }
}

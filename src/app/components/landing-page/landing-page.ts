// Archivo: landing-page.ts
// Componente Angular - Landing Page Spider-Man
import { Component, OnInit, Renderer2, ElementRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css'],
  standalone: true,
  imports: [RouterLink]
})
export class LandingPage implements OnInit {
  constructor(private renderer: Renderer2, private el: ElementRef) {}

  ngOnInit(): void {
    // Pequeña animación de entrada
    setTimeout(() => {
      const hero = this.el.nativeElement.querySelector('.hero-comic');
      if (hero) {
        this.renderer.setStyle(hero, 'opacity', '1');
        this.renderer.setStyle(hero, 'transform', 'none');
      }
    }, 100);
  }
}

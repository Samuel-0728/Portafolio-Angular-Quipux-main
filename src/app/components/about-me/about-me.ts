// Archivo: about-me.ts
// Componente Angular - Sección "Sobre mí" estilo Spider-Man
import { Component, OnInit, Renderer2, ElementRef } from '@angular/core';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.html',
  styleUrls: ['./about-me.css']
})
export class AboutMe implements OnInit {  // 👈 cambia aquí el nombre
  constructor(private renderer: Renderer2, private el: ElementRef) {}

  ngOnInit(): void {
    // Añadimos la clase 'show' al hero para activar la animación CSS
    setTimeout(() => {
      const hero = this.el.nativeElement.querySelector('.about-hero');
      if (hero) {
        this.renderer.addClass(hero, 'show');
      }
    }, 80);
  }
}

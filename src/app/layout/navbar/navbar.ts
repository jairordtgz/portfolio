import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html'
})
export class NavbarComponent {
  private destroyRef = inject(DestroyRef);

  menuOpen = false;
  /** Sección visible en pantalla (scrollspy). */
  active = signal('');
  /** Avance de lectura de la página, de 0 a 1. */
  progress = signal(0);

  navLinks = [
    { id: 'resumen',     label: 'Sobre mí' },
    { id: 'educacion',   label: 'Educación' },
    { id: 'experiencia',  label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'proyectos',   label: 'Proyectos' },
    { id: 'contacto',    label: 'Contacto' },
    { id: 'logros',      label: 'Logros' },
    { id: 'testimonios', label: 'Referencias' },
    { id: 'form_contacto', label: 'Formulario de contacto' },
  ];

  constructor() {
    afterNextRender(() => {
      // Barra de progreso
      let frame = 0;
      const update = () => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      update();

      // Scrollspy: la sección que cruza el centro de la pantalla es la activa
      const observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const link of this.navLinks) {
        const section = document.getElementById(link.id);
        if (section) observer.observe(section);
      }

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
        if (frame) cancelAnimationFrame(frame);
      });
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  scrollTo(id: string, event: Event): void {
    event.preventDefault();
    this.menuOpen = false;
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
}

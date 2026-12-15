import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Elementos ya visibles durante la carga inicial no se animan (evita parpadeos). */
const BOOT_WINDOW_MS = 1500;

/**
 * Revela el elemento cuando entra en pantalla al hacer scroll.
 *
 * - Sin JavaScript (o durante SSR) el contenido siempre es visible: el estado
 *   oculto (`.reveal`) solo se añade en el navegador, después de hidratar.
 * - Respeta `prefers-reduced-motion`.
 * - Uso: `appReveal` o `[appReveal]="120"` (retardo en ms, para escalonar).
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective {
  readonly delay = input<string | number>('', { alias: 'appReveal' });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
      ) {
        return;
      }

      const el = this.el;
      const delay = Number(this.delay()) || 0;
      if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);

      const visibleAtBoot =
        performance.now() < BOOT_WINDOW_MS && el.getBoundingClientRect().top < window.innerHeight;
      if (visibleAtBoot) return;

      el.classList.add('reveal');

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}

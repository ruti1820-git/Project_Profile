import { AfterViewInit, Directive, ElementRef, inject, input, OnDestroy } from '@angular/core';

/**
 * Fades an element in when it scrolls into view.
 * Usage: <div appReveal> or <div appReveal [revealDelay]="100">
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly revealDelay = input(0);

  ngAfterViewInit() {
    const node = this.el.nativeElement as HTMLElement;
    node.classList.add('reveal');
    node.style.animationDelay = `${this.revealDelay()}ms`;

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('visible');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            node.classList.add('visible');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}

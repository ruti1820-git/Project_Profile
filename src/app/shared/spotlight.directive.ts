import { Directive, ElementRef, HostListener, inject, OnInit } from '@angular/core';

/** A soft glow that follows the cursor inside a card. Usage: <div class="card" appSpotlight> */
@Directive({ selector: '[appSpotlight]' })
export class SpotlightDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);

  ngOnInit() {
    (this.el.nativeElement as HTMLElement).classList.add('spotlight');
  }

  @HostListener('pointermove', ['$event'])
  move(e: PointerEvent) {
    const node = this.el.nativeElement as HTMLElement;
    const r = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${e.clientX - r.left}px`);
    node.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}

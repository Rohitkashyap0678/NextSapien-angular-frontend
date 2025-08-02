import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appScrollToTop]'
})
export class ScrollToTopDirective {
  @Input() scrollTarget: string | HTMLElement = 'window';
  @Input() scrollDuration: number = 300;

  constructor(private elementRef: ElementRef) {}

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    event.preventDefault();
    this.scrollToTop();
  }

  private scrollToTop(): void {
    const target = this.getScrollTarget();
    
    if (target === window) {
      this.smoothScrollWindow();
    } else if (target instanceof HTMLElement) {
      this.smoothScrollElement(target);
    }
  }

  private getScrollTarget(): Window | HTMLElement {
    if (this.scrollTarget === 'window' || !this.scrollTarget) {
      return window;
    }
    
    if (typeof this.scrollTarget === 'string') {
      const element = document.querySelector(this.scrollTarget) as HTMLElement;
      return element || window;
    }
    
    return this.scrollTarget;
  }

  private smoothScrollWindow(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  private smoothScrollElement(element: HTMLElement): void {
    element.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
} 
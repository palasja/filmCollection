import { AfterContentInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
})
export class Autofocus implements AfterContentInit {
  private el = inject(ElementRef);

  constructor() { }
  ngAfterContentInit(): void {
    this.el.nativeElement.focus();
  }
}

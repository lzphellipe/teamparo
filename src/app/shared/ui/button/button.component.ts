import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

/**
 * Botão do design system.
 * - [routerLink] -> navegação interna (SPA)
 * - [href]       -> link externo / âncora
 * - sem ambos    -> <button>
 */
@Component({
  selector: 'tp-button',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (routerLink) {
      <a [routerLink]="routerLink" [fragment]="fragment" class="tp-btn" [class]="cls"><ng-content /></a>
    } @else if (href) {
      <a [href]="href" class="tp-btn" [class]="cls"><ng-content /></a>
    } @else {
      <button [type]="type" class="tp-btn" [class]="cls"><ng-content /></button>
    }
  `,
})
export class ButtonComponent {
  @Input() variant: Variant = 'primary';
  @Input() href?: string;
  @Input() routerLink?: string | unknown[];
  @Input() fragment?: string;
  @Input() type: 'button' | 'submit' = 'button';
  get cls(): string { return 'tp-btn--' + this.variant; }
}

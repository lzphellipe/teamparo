import { Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

/**
 * Botão do design system.
 * - [routerLink] -> navegação interna (SPA)
 * - [href]       -> link externo / âncora
 * - sem ambos    -> <button>
 *
 * O conteúdo projetado fica num único <ng-content> dentro de um ng-template
 * reutilizado em cada ramo. Com vários <ng-content> o Angular só projeta num
 * deles, deixando os outros botões sem texto.
 */
@Component({
  selector: 'tp-button',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    @if (routerLink) {
      <a [routerLink]="routerLink" [fragment]="fragment" class="tp-btn" [class]="cls">
        <ng-container [ngTemplateOutlet]="conteudo" />
      </a>
    } @else if (href) {
      <a [href]="href" class="tp-btn" [class]="cls">
        <ng-container [ngTemplateOutlet]="conteudo" />
      </a>
    } @else {
      <button [type]="type" class="tp-btn" [class]="cls">
        <ng-container [ngTemplateOutlet]="conteudo" />
      </button>
    }
    <ng-template #conteudo><ng-content /></ng-template>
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

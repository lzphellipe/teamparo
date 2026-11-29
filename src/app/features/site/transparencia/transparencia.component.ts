import { Component, OnInit, inject } from '@angular/core';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { SectionHeadingComponent } from '../../../shared/ui/section-heading/section-heading.component';
import { ContentService } from '../../../core/services/content.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'tp-transparencia',
  standalone: true,
  imports: [ButtonComponent, SectionHeadingComponent],
  templateUrl: './transparencia.component.html',
  styleUrl: './transparencia.component.scss',
})
export class TransparenciaComponent implements OnInit {
  readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Transparência — TEAMPARO',
      description: 'Prestação de contas da TEAMPARO: documentos, como aplicamos as doações e quem administra a associação.',
    });
  }
}

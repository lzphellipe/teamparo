import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { CadastroService } from '../../../core/services/cadastro.service';
import { SeoService } from '../../../core/services/seo.service';
import { Apoio, CadastroFamilia, Diagnostico } from '../../../core/models/cadastro.models';

/** Exige ao menos uma opção marcada num FormArray de checkboxes. */
function minimoUm(control: AbstractControl): ValidationErrors | null {
  return ((control.value as boolean[]) ?? []).some(Boolean) ? null : { minimoUm: true };
}

@Component({
  selector: 'tp-cadastro-familia',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent],
  templateUrl: './cadastro-familia.component.html',
  styleUrl: './cadastro-familia.component.scss',
})
export class CadastroFamiliaComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly cadastro = inject(CadastroService);
  private readonly seo = inject(SeoService);

  readonly ufs = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
  readonly parentescos = ['Mãe', 'Pai', 'Avó / Avô', 'Responsável legal', 'A própria pessoa', 'Outro'];
  readonly diagnosticos: Diagnostico[] = ['TEA', 'TDAH', 'TAG', 'Síndrome de Down', 'Deficiência intelectual', 'Em investigação', 'Outro'];
  readonly apoios: Apoio[] = ['Grupos de apoio', 'Orientação sobre diagnóstico', 'Inclusão escolar', 'Orientação jurídica / direitos', 'Encaminhamento para terapias', 'Atividades socioemocionais'];

  readonly enviando = signal(false);
  readonly protocolo = signal<string | null>(null);
  readonly erroEnvio = signal(false);

  readonly form = this.fb.group({
    responsavelNome: ['', [Validators.required, Validators.minLength(3)]],
    parentesco: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required, Validators.minLength(10)]],
    cidade: ['', Validators.required],
    uf: ['', Validators.required],
    pessoaNome: ['', [Validators.required, Validators.minLength(2)]],
    nascimento: ['', Validators.required],
    diagnosticos: this.fb.array(this.diagnosticos.map(() => this.fb.control(false)), { validators: minimoUm }),
    temLaudo: [false],
    emAcompanhamento: [false],
    apoios: this.fb.array(this.apoios.map(() => this.fb.control(false))),
    observacoes: [''],
    consentimento: [false, Validators.requiredTrue],
  });

  get diagnosticosArray(): FormArray<FormControl<boolean>> { return this.form.get('diagnosticos') as FormArray<FormControl<boolean>>; }
  get apoiosArray(): FormArray<FormControl<boolean>> { return this.form.get('apoios') as FormArray<FormControl<boolean>>; }

  ngOnInit(): void {
    this.seo.update({
      title: 'Cadastro de famílias atípicas — TEAMPARO',
      description: 'Cadastre sua família e receba o acolhimento e a orientação da TEAMPARO.',
    });
  }

  /** true quando o campo é inválido e já foi tocado/enviado — controla a mensagem de erro. */
  invalido(nome: string): boolean {
    const c = this.form.get(nome);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  enviar(): void {
    this.erroEnvio.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // leva o foco ao primeiro campo inválido
      queueMicrotask(() => document.querySelector<HTMLElement>('[aria-invalid="true"], .campo-invalido')?.focus());
      return;
    }

    const v = this.form.getRawValue();
    const dados: CadastroFamilia = {
      responsavelNome: v.responsavelNome!,
      parentesco: v.parentesco!,
      email: v.email!,
      telefone: v.telefone!,
      cidade: v.cidade!,
      uf: v.uf!,
      pessoaNome: v.pessoaNome!,
      nascimento: v.nascimento!,
      diagnosticos: this.diagnosticos.filter((_, i) => v.diagnosticos![i]),
      temLaudo: v.temLaudo!,
      emAcompanhamento: v.emAcompanhamento!,
      apoios: this.apoios.filter((_, i) => v.apoios![i]),
      observacoes: v.observacoes || undefined,
      consentimento: v.consentimento!,
    };

    this.enviando.set(true);
    this.cadastro.enviar(dados).subscribe({
      next: ({ protocolo }) => {
        this.enviando.set(false);
        this.protocolo.set(protocolo);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: () => {
        this.enviando.set(false);
        this.erroEnvio.set(true);
      },
    });
  }

  novoCadastro(): void {
    this.form.reset();
    this.protocolo.set(null);
  }
}

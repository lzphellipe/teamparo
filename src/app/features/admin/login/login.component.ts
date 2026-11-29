import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'tp-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly enviando = signal(false);
  readonly erro = signal<string | null>(null);

  readonly form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  ngOnInit(): void {
    // Já autenticado? Vai direto para o painel.
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/admin']);
    }
  }

  entrar(): void {
    this.erro.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, password } = this.form.getRawValue();
    this.enviando.set(true);
    this.auth.login(username!, password!).subscribe({
      next: () => {
        this.enviando.set(false);
        this.router.navigate(['/admin']);
      },
      error: () => {
        this.enviando.set(false);
        // Mensagem genérica de propósito: não revela se o usuário existe.
        this.erro.set('Usuário ou senha inválidos.');
      },
    });
  }
}

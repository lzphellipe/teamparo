import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { CadastroFamilia } from '../models/cadastro.models';

/**
 * Recebe os cadastros de famílias atípicas.
 *
 * Hoje é um mock que apenas confirma o envio. Para ligar ao back-end
 * Spring Boot, troque o corpo de `enviar` por:
 *   return this.http.post<void>('/api/familias', dados);
 */
@Injectable({ providedIn: 'root' })
export class CadastroService {
  enviar(dados: CadastroFamilia): Observable<{ protocolo: string }> {
    // Protocolo fictício só para dar retorno ao usuário.
    const protocolo = 'TP-' + Date.now().toString().slice(-6);
    // eslint-disable-next-line no-console
    console.info('[TEAMPARO] cadastro recebido (mock):', dados);
    return of({ protocolo }).pipe(delay(600));
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Acessorios } from '../../shared/domain/acessorios';

@Injectable({
  providedIn: 'root'
})
export class AcessoriosService {

  http = inject(HttpClient);

  public findAll(): Observable<Acessorios[]> {
    return this.http.get<Acessorios[]>('http://localhost:8080/acessorios');
  }

  public findById(id: number): Observable<Acessorios> {
    return this.http.get<Acessorios>(`http://localhost:8080/acessorios/${id}`);
  }

  public createAcessorios(veiculo: Acessorios) {
    return this.http.post('http://localhost:8080/acessorios', veiculo);
  }

  public updateAcessorios(veiculoId: number, veiculo: Acessorios) {
    return this.http.put(`http://localhost:8080/acessorios/${veiculoId}`, veiculo);
  }

  public deleteAcessorios(veiculoId: number) {
    return this.http.delete(`http://localhost:8080/acessorios/${veiculoId}`);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Veiculo } from '../../shared/domain/veiculos';

@Injectable({
  providedIn: 'root'
})
export class VeiculosService {

  http = inject(HttpClient);

  public findAll(): Observable<Veiculo[]> {
    return this.http.get<Veiculo[]>('http://localhost:8080/veiculos');
  }

  public findById(id: number): Observable<Veiculo> {
    return this.http.get<Veiculo>(`http://localhost:8080/veiculos/${id}`);
  }

  public createVeiculo(veiculo: Veiculo) {
    return this.http.post('http://localhost:8080/veiculos', veiculo);
  }

  public updateVeiculo(veiculoId: number, veiculo: Veiculo) {
    return this.http.put(`http://localhost:8080/veiculos/${veiculoId}`, veiculo);
  }

  public adicionarAcessorioVeiculo(veiculoId: number, acessorioId: number) {
    return this.http.patch(`http://localhost:8080/veiculos/${veiculoId}/adicionar-acessorio/${acessorioId}`, null);
  }

  public removerAcessorioVeiculo(veiculoId: number, acessorioId: number) {
    return this.http.patch(`http://localhost:8080/veiculos/${veiculoId}/remover-acessorio/${acessorioId}`, null);
  }

  public deleteVeiculo(veiculoId: number) {
    return this.http.delete(`http://localhost:8080/veiculos/${veiculoId}`);
  }
}

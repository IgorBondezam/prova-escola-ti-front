import { NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatTable,
  MatColumnDef,
  MatCell,
  MatHeaderCell,
  MatHeaderCellDef,
  MatCellDef,
  MatHeaderRowDef,
  MatRowDef,
  MatHeaderRow,
  MatRow
} from '@angular/material/table';
import { Router } from '@angular/router';
import { take } from 'rxjs';
import { Veiculo } from '../../../shared/domain/veiculos';
import { VeiculosService } from '../veiculos.service';

@Component({
  selector: 'app-veiculos',
  standalone: true,
  imports: [
    MatTable,
    MatColumnDef,
    MatCell,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatHeaderRow,
    MatRow,
    NgIf,
    MatButton,
  ],
  providers: [VeiculosService],
  templateUrl: './veiculos-list.component.html',
  styleUrl: './veiculos-list.component.css'
})
export class VeiculosListComponent implements OnInit {

  public veiculosTable: Veiculo[] = [];
  public veiculoService: VeiculosService = inject(VeiculosService);
  public router: Router= inject(Router);

  public columns: string[] = ['id', 'modelo', 'anoFabricacao', 'placa', 'acoes']


  ngOnInit(): void {
    this.findAll();
  }

  findAll() {
    this.veiculoService.findAll().pipe(take(1)).subscribe(veiculos => {
      this.veiculosTable = veiculos;
    });
  }

  addData() {
    this.router.navigate(['veiculos/new']);
  }

  editar(id: number) {
    this.router.navigate(['veiculos/' + id]);
  }

  excluir(id: number) {
    this.veiculoService.deleteVeiculo(id).pipe(take(1)).subscribe(() => {
      this.findAll();
    });
  }
}

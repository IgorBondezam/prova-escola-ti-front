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
  MatHeaderRowDef, MatRowDef, MatHeaderRow, MatRow
} from '@angular/material/table';
import { Router } from '@angular/router';
import { take } from 'rxjs';
import { Acessorios } from '../../../shared/domain/acessorios';
import { AcessoriosService } from '../acessorios.service';

@Component({
  selector: 'app-acessorios',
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
  providers: [AcessoriosService],
  templateUrl: './acessorios-list.component.html',
  styleUrl: './acessorios-list.component.css'
})
export class AcessoriosListComponent implements OnInit {

  public acessoriosTable: Acessorios[] = [];
  public acessorioService: AcessoriosService = inject(AcessoriosService);
  public router: Router= inject(Router);

  public columns: string[] = ['id', 'nome', 'acoes']


  ngOnInit(): void {
    this.findAll();
  }

  findAll() {
    this.acessorioService.findAll().pipe(take(1)).subscribe(acessorios => {
      this.acessoriosTable = acessorios;
    });
  }

  addData() {
    this.router.navigate(['acessorios/new']);
  }

  editar(id: number) {
    this.router.navigate(['acessorios/' + id]);
  }

  excluir(id: number) {
    this.acessorioService.deleteAcessorios(id).pipe(take(1)).subscribe(() => {
      this.findAll();
    });
  }
}

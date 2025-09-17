import { NgIf } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatInput, MatLabel, MatFormField } from '@angular/material/input';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatHeaderCellDef
} from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { Acessorios } from '../../../shared/domain/acessorios';
import { Veiculo } from '../../../shared/domain/veiculos';
import { AcessoriosService } from '../../acessorios/acessorios.service';
import { VeiculosService } from '../veiculos.service';
import { VeiculoForm } from './veiculo.form';

@Component({
  selector: 'app-veiculo-form',
  imports: [
    MatButton,
    MatLabel,
    MatFormField,
    ReactiveFormsModule,
    MatLabel,
    MatInput,
    MatLabel,
    MatFormField,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
    NgIf,
    MatHeaderCellDef,
    MatDivider,
  ],
  templateUrl: './veiculos-form.component.html',
  styleUrls: ['./veiculos-form.component.css']
})
export class VeiculosFormComponent implements OnInit {
  veiculoForm!: FormGroup;

  private fb: FormBuilder = inject(FormBuilder);
  private veiculosService: VeiculosService = inject(VeiculosService);
  private router: Router = inject(Router);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  public veiculoSelecionado: Veiculo | null = null;

  public veiculoId: string | null;

  ngOnInit(): void {
    this.veiculoForm = VeiculoForm.create(this.fb);
    this.veiculoId = this.activatedRoute.snapshot.paramMap.get('id');

    this.setupFormInit();
  }

  private setupFormInit() {
    if(!!this.veiculoId) {
      this.veiculosService.findById(Number(this.veiculoId)).pipe(take(1)).subscribe({
        next: veiculo => {
          this.veiculoForm.reset(veiculo);
          this.veiculoSelecionado = veiculo;
        },
        error: error => {
          console.error(error);
        }
      });
      this.findAllAcessorios();
    }
  }

  onSubmit(): void {
    if (this.veiculoForm.valid) {
      const veiculo: Veiculo = this.veiculoForm.value;

      if(!!this.veiculoId) {
        this.veiculosService.updateVeiculo(Number(this.veiculoId), veiculo).pipe(take(1)).subscribe({
          next: data => {
            console.log('Veículo atualizado', data);
            this.router.navigate(['/veiculos']);
          },
          error: error => {
            console.error(error);
          }
        });
        return;
      }

      this.veiculosService.createVeiculo(veiculo).pipe(take(1)).subscribe({
        next: data => {
          console.log('Veículo criado', data);
          this.router.navigate(['/veiculos']);
        },
        error: error => {
          console.error(error);
        }
      })
    }
  }





  public acessoriosTable: Acessorios[] = [];
  public acessorioService: AcessoriosService = inject(AcessoriosService);

  public columns: string[] = ['id', 'nome', 'acoes']


  findAllAcessorios() {
    this.acessorioService.findAll().pipe(take(1)).subscribe(acessorios => {
      this.acessoriosTable =  acessorios;
    });
  }

  onAdicionarClick(acessorio: Acessorios): void {
    this.veiculosService.adicionarAcessorioVeiculo(Number(this.veiculoId), acessorio.id).pipe(take(1)).subscribe({
      next: () => {
        this.veiculoSelecionado?.acessorios.push(acessorio);
      }
    })
  }

  onRemoverClick(acessorio: Acessorios): void {
    this.veiculosService.removerAcessorioVeiculo(Number(this.veiculoId), acessorio.id).pipe(take(1)).subscribe({
      next: () => {
        this.veiculoSelecionado?.acessorios.splice(this.veiculoSelecionado?.acessorios.indexOf(acessorio), 1);
      }
    })
  }

  veiculoTemAcessorioById(acessorioId: number): boolean | undefined {
    return this.veiculoSelecionado?.acessorios?.some(acessorio => acessorio.id === acessorioId);
  }
}

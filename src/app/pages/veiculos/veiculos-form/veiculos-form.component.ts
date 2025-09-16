import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatInput, MatLabel, MatFormField } from '@angular/material/input';
import { Router, ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { Veiculo } from '../../../shared/domain/veiculos';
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

  private veiculoId: string | null;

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
        },
        error: error => {
          console.error(error);
        }
      });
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
}

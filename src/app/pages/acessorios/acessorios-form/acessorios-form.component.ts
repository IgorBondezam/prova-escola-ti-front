import { NgIf } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatInput, MatLabel, MatFormField } from '@angular/material/input';
import { Router, ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { Acessorios } from '../../../shared/domain/acessorios';
import { AcessoriosService } from '../acessorios.service';
import { AcessoriosForm } from './acessorios.form';

@Component({
  selector: 'app-acessorio-form',
  imports: [
    MatButton,
    MatLabel,
    MatFormField,
    ReactiveFormsModule,
    MatLabel,
    MatInput,
    MatLabel,
    MatFormField,
    NgIf,
  ],
  templateUrl: './acessorios-form.component.html',
  styleUrls: ['./acessorios-form.component.css']
})
export class AcessoriosFormComponent implements OnInit {
  acessorioForm!: FormGroup;

  private fb: FormBuilder = inject(FormBuilder);
  private acessoriosService: AcessoriosService = inject(AcessoriosService);
  private router: Router = inject(Router);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  public acessorioId: string | null;

  ngOnInit(): void {
    this.acessorioForm = AcessoriosForm.create(this.fb);
    this.acessorioId = this.activatedRoute.snapshot.paramMap.get('id');

    this.setupFormInit();
  }

  private setupFormInit() {
    if(!!this.acessorioId) {
      this.acessoriosService.findById(Number(this.acessorioId)).pipe(take(1)).subscribe({
        next: acessorio => {
          this.acessorioForm.reset(acessorio);
        },
        error: error => {
          console.error(error);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.acessorioForm.valid) {
      const acessorio: Acessorios = this.acessorioForm.value;

      if(!!this.acessorioId) {
        this.acessoriosService.updateAcessorios(Number(this.acessorioId), acessorio).pipe(take(1)).subscribe({
          next: data => {
            console.log('Veículo atualizado', data);
            this.router.navigate(['/acessorios']);
          },
          error: error => {
            console.error(error);
          }
        });
        return;
      }

      this.acessoriosService.createAcessorios(acessorio).pipe(take(1)).subscribe({
        next: data => {
          console.log('Veículo criado', data);
          this.router.navigate(['/acessorios']);
        },
        error: error => {
          console.error(error);
        }
      })
    }
  }
}

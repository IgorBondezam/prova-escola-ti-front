import { Routes } from '@angular/router';
import { AcessoriosFormComponent } from './pages/acessorios/acessorios-form/acessorios-form.component';
import { AcessoriosListComponent } from './pages/acessorios/acessorios-list/acessorios-list.component';
import { VeiculosFormComponent } from './pages/veiculos/veiculos-form/veiculos-form.component';
import { VeiculosListComponent } from './pages/veiculos/veiculos-list/veiculos-list.component';

export const routes: Routes = [
  {
    path: 'veiculos',
    children: [
      { path: '',   component: VeiculosListComponent },
      { path: 'new',   component:VeiculosFormComponent },
      { path: ':id',   component:VeiculosFormComponent },
    ]
  },
  {
    path: 'acessorios',
    children: [
      { path: '',   component: AcessoriosListComponent },
      { path: 'new',   component:AcessoriosFormComponent },
      { path: ':id',   component:AcessoriosFormComponent },
    ]
  }
];

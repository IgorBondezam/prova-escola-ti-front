import { Routes } from '@angular/router';
import { AcessoriosComponent } from './pages/acessorios/acessorios.component';
import { VeiculosFormComponent } from './pages/veiculos/veiculos-form/veiculos-form.component';
import { VeiculosListComponent } from './pages/veiculos/veiculos-list/veiculos-list.component';

export const routes: Routes = [
  {
    path: 'veiculos',
    children: [
      { path: '',   component: VeiculosListComponent },
      { path: 'new ',   component:VeiculosFormComponent },
      { path: ':id ',   component:VeiculosFormComponent },
    ]
  },
  {
    path: 'acessorios',
    component: AcessoriosComponent,
  }
];

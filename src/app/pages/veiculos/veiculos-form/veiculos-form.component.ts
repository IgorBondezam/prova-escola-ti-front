import { Component } from '@angular/core';
import { MatInput, MatSuffix, MatFormField, MatLabel } from '@angular/material/input';

@Component({
  selector: 'app-veiculos-form',
  standalone: true,
  imports: [
    MatFormField,
    MatFormField,
    MatInput,
    MatFormField,
    MatLabel
  ],
  templateUrl: './veiculos-form.component.html',
  styleUrl: './veiculos-form.component.css'
})
export class VeiculosFormComponent {

}

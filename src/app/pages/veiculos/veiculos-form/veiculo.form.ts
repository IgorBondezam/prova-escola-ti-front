import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class VeiculoForm {
  public static create(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [null],
      modelo: ['', Validators.required],
      anoFabricacao: [null, [Validators.required, Validators.min(1000), Validators.max(9999)]],
      placa: ['']
    });
  }
}

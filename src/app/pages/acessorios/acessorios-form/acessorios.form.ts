import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class AcessoriosForm {
  public static create(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [null],
      nome: ['', Validators.required],
    });
  }
}

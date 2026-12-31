import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  @Input() form: FormGroup = new FormGroup({});
  @Input() name: string = '';
  @Input() type: string = 'text';
  @Input() label: string = '';
  @Input() errorMessage: string = '';

  getControl() {
    return this.form.get(this.name) as FormControl;
  }
}

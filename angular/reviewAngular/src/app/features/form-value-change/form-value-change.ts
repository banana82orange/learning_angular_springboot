import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-value-change',
  imports: [ReactiveFormsModule],
  templateUrl: './form-value-change.html',
  styleUrl: './form-value-change.css',
})
export class FormValueChange {
  form: FormGroup = new FormBuilder().group({
    name: [''],
    age: ['']
  });
  signalForm = signal(this.form);
  signalName = signal<string>('');
  signalAge = signal<string>('');
  constructor() {
    this.form.valueChanges.subscribe(value => {
      this.signalName.set(value.name);
      this.signalAge.set(value.age);
    });
  }

  ngOnInit() {
  }

}

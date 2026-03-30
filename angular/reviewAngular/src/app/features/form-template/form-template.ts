import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { customevalidators } from 'shared/validator/customevalidators';
import { usernameAvailableValidator } from 'shared/validator/usernameAvailableValidator';

@Component({
  selector: 'app-form-template',
  imports: [MatCardModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './form-template.html',
  styleUrl: './form-template.css',
})
export class FormTemplate {
  form = new FormGroup({
    name: new FormControl('', [Validators.required, customevalidators(/admin/i)]),
    email: new FormControl('', [Validators.required], [usernameAvailableValidator()]),
    password: new FormControl('', Validators.required),
  });

  onSubmit() {
    if (this.form.status === 'VALID') {
      console.log(this.form.value);
    }

    else if (this.form.status === 'DISABLED') {
      console.log(this.form.value);
      console.log('form is disabled');
    }
    else {
      console.log(this.form.value);
      console.log('form is invalid');
    }
  }

  disableValidateForm(condition: boolean) {
    if (condition) {
      this.form.controls.name.disable();
      this.form.controls.email.disable();
      this.form.controls.password.disable();
      this.form.reset();
      // this.form.controls.name.setValue("");
      // this.form.controls.email.setValue("");
      // this.form.controls.password.setValue("");
    } else {
      this.form.controls.name.enable();
      this.form.controls.email.enable();
      this.form.controls.password.enable();
    }
  }

}

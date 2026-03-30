import { Component, inject, signal } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { usernameAvailableValidator } from '../../shared/validators/username.validator';

@Component({
  selector: 'app-form-validator',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-validator.html',
  styleUrl: './form-validator.css',
})
export class FormValidator {
  private userService = inject(UserService);
  submitAttempted = signal(false);

  usernameControl = new FormControl('', {
    validators: [Validators.required, Validators.minLength(3)],
    asyncValidators: [usernameAvailableValidator(this.userService)],
    nonNullable: true
  });

  productNameControl = new FormControl('', {
    validators: [Validators.required, Validators.minLength(3)],
    nonNullable: true
  });

  usernameValue = toSignal(this.usernameControl.valueChanges, { initialValue: '' });

  isChecking = toSignal(
    this.usernameControl.statusChanges.pipe(map(s => s === 'PENDING')),
    { initialValue: false }
  );

  removeValidators() {
    this.productNameControl.removeValidators([Validators.required]);
    this.productNameControl.updateValueAndValidity();
  }

  addValidators() {
    this.productNameControl.addValidators([Validators.required]);
    this.usernameControl.updateValueAndValidity();
  }
  onToggleCheckbox(isChecked: boolean) {
    const companyControl = this.productNameControl;
    if (isChecked) {
      companyControl.disable();
      companyControl.setValue('');
      companyControl.removeValidators([Validators.required]);

    } else {
      companyControl.enable();
      companyControl.addValidators([Validators.required]);
    }
    companyControl.updateValueAndValidity();
  }

  onSubmit() {
    this.submitAttempted.set(true);
    if (this.productNameControl.invalid) {
      console.log("send data");
    }
  }
}

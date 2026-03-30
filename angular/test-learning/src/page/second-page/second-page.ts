import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-second-page',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './second-page.html',
  styleUrl: './second-page.css',
})
export class SecondPage {

  form = new FormGroup({
    name: new FormControl('',
      ([
        Validators.required,
        // Validators.minLength(3),
        // Validators.maxLength(10)
      ])),
    email: new FormControl('', Validators.required),
  })
  canDeactivate(): boolean {
    const confirmExit = window.confirm("Flow Check: คุณกำลังจะออกจากหน้านี้ ยืนยันไหม?");

    if (confirmExit) {
      console.log("User ตกลง: ให้เปลี่ยนหน้าได้");
      return true;
    } else {
      console.log("User ยกเลิก: ระงับการเปลี่ยนหน้า");
      return false;
    }
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return
    }
    console.log(this.form.value)
  }
  // with disable and enable
  onDisable() {
    this.form.controls['name'].disable();
    // this.form.controls['name'].setValue("");
    // this.form.controls.name.disable();
  }
  onEnable() {
    this.form.controls['name'].enable();
    this.form.controls.name.enable();
  }
  //with remove validator
  onRemoveValidator() {
    this.form.controls.name.removeValidators(Validators.required);
    this.form.controls.name.setErrors(null);
    this.form.updateValueAndValidity();
  }
  onAddValidator() {
    this.form.controls.name.addValidators(Validators.required);
    this.form.controls.name.setErrors(null);
    this.form.updateValueAndValidity();
  }

}

import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';


import { SITValidators } from '@table/validators/sit.validator';
import {
  ManualDetectionService,
  SnackbarService,
  SpinnerService,
} from '@sbs-angular/core';
@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, ReactiveFormsModule],
  templateUrl: './table.html',
  styleUrls: ['./table.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Table {
  protected snackbarService: SnackbarService;

  form!: FormGroup;

  constructor(
    snackbarService: SnackbarService,
    dialog: MatDialog,
    readonly spinner: SpinnerService,
    mds$: ManualDetectionService,
    private formBuilder: FormBuilder,
    private cdf: ChangeDetectorRef,
    private http: HttpClient,

  ) {
    super(snackbarService, dialog, spinner, mds$);

  }

  ngOnDestroy(): void {
  }

  ngOnInit() {
    this.form = this.formBuilder.group({
      arrDateFrom: ["", [SITValidators.isRequire]],
      arrDateTo: ["", [SITValidators.isRequire]],
      depDateFrom: ["", [SITValidators.isRequire]],
      depDateTo: ["", [SITValidators.isRequire]],
    }, { updateOn: 'blur' });
  }

  save() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }


  }

  clear() {
    this.form.markAsUntouched();
    this.form.reset();
  }

}
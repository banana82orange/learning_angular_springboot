// import { Component, signal, computed, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Component, signal, computed, inject } from '@angular/core';
import { CardModal } from '../../shared/components/card-modal/card-modal';
import { SitAutocompleteComponent } from '../../component/sit-autocomplete/sit-autocomplete.component';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject, switchMap, takeUntil } from 'rxjs';
import { ListDataService } from '../../services/listData.service';
import { SitButtonComponent } from "../../component/sit-button/sit-button.component";
import { AlertDialogComponent } from '../../component/alert-dialog/alert-dialog.component';

import { MatDialog } from '@angular/material/dialog';
import { SitButtonIconComponent } from "../../component/sit-button-icon/sit-button-icon.component";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
export interface Permission extends commonPermission {
  update?: boolean;
  editActiveStatus?: boolean;
}
export interface commonPermission {
  search?: boolean;
  add?: boolean;
  edit?: boolean;
  view?: boolean;
  delete?: boolean;
  export?: boolean;
  upload?: boolean;
}

@Component({
  imports: [CardModal, SitAutocompleteComponent, ReactiveFormsModule, SitButtonComponent, AlertDialogComponent, SitButtonIconComponent],
  templateUrl: './simple-page.html',
  styleUrl: './simple-page.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,

})
export class SimplePage {
  getListData = inject(ListDataService);
  // constructor(private readonly cdf: ChangeDetectorRef,

  // ) {
  // }
  permission: Permission = { search: true, view: true };

  nationalityAutocomplete$ = new Subject<any>();
  destroy$ = new Subject<any>();
  private simple = signal(false);

  formInput = new FormGroup({
    nationalityName: new FormControl('', [Validators.required]),
    nationalityCode: new FormControl('', [Validators.required]),
  });

  count = signal(0);
  isEven = computed(() => this.count() % 2 === 0);

  name = signal<string>("John Doe");
  email = signal<string>("john.doe@example.com");
  age = signal<number>(30);

  dialog = inject(MatDialog);
  openMyDialog() {
    const dialogRef = this.dialog.open(AlertDialogComponent, {
      width: '400px',
      // ข้อมูลที่จะส่งเข้าไปใน @Inject(MAT_DIALOG_DATA)
      data: {
        title: 'ยืนยันการบันทึก',
        message: 'คุณต้องการบันทึกการตั้งค่า Viewer หรือไม่?',
        confirmText: 'ตกลง',
        cancelText: 'ยกเลิก'
      },
      // การตั้งค่าอื่นๆ (เลือกได้)
      disableClose: true, // ป้องกันการกดข้างนอกเพื่อปิด
      autoFocus: true     // โฟกัสที่ปุ่มแรกอัตโนมัติ
    });

    // รับผลลัพธ์หลังจาก Dialog ปิดลง
    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        console.log('User clicked Confirm');
        // ทำงานที่ต้องการหลังจากกดยืนยัน
      } else {
        console.log('User cancelled');
      }
    });
  }
  constructor() {

  }
  ngOnInit(): void {
    this.nationalityAutocomplete$
      .pipe(takeUntil(this.destroy$),
        switchMap((term: string) => {
          return this.getListData.getListData();
        })
      )
      .subscribe((res) => {
        if (res) {
          console.log(res);
          this.nationalityList = res.data;
          this.nationalityListSignal.set(res.data);
          // this.nationalityList.set(res.data);
        }
      })

  }
  nationalityListSignal = signal([]);
  nationalityList = [];
  form: any = {
    "messageCode": "X00000",
    "messageDesc": "Success",
    "displayStatus": "S",
    "componentType": "S",
    "data": [
      {
        "key": "tUWFWm603eoszPL+HnYWEQ==",
        "value": "USA : AMERICAN"
      },
      {
        "key": "tUWFWm603eoszPL+HnYWEQ==",
        "value": "USA132 : AMERICAN132"
      }
    ]
  }



  testClick() {
    console.log("test click ")
    this.simple.update(value => !value);
    console.log(this.simple());
  }
  increament() {
    this.count.update(value => value + 1);
    this.age.update(value => value + 1);

    console.log("this.form.data", this.form.data)
    this.getListData.getListData().pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        if (res) {
          console.log(res);
          this.nationalityList = res.data;
          this.nationalityListSignal.set(res.data);
          // this.nationalityList.set(res.data);
        }
      })
    console.log(this.formInput.controls.nationalityName.value)
    console.log(this.formInput.controls.nationalityCode.value)
  }
  decreament() {
    this.count.update(value => value - 1);
    this.age.update(value => value - 1);
  }

  onAgePlusTen(age: number) {
    console.log(age);
  }

  selectNationality(event: any) {
    // this.nationalityList.set([]);
    this.nationalityList = [];
    this.nationalityListSignal.set([]);
    console.log(event);
  }
  searchNationality() {

    this.getListData.getListData().pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        if (res) {
          console.log("call to get list in searchNationality in search");
          this.nationalityList = res.data;
          this.nationalityListSignal.set(res.data);
          // this.nationalityList.set(res.data);
        }
      })

    // console.log("searchNationality");
  }
}

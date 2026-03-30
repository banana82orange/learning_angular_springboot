import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { UserProfileComponent } from '@components/user-profile-component/user-profile-component';
import { ChildModalComponent } from '@components/child-modal-component/child-modal-component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-view-chil',
  imports: [UserProfileComponent, ChildModalComponent, MatButtonModule],
  templateUrl: './view-chil.html',
  styleUrl: './view-chil.css',
})
export class ViewChil {
  // @ViewChild ใช้สำหรับเรียกใช้ method หรือ property ของ element
  @ViewChild('myBox') box!: ElementRef<HTMLDivElement>;
  // @ViewChild ใช้สำหรับเรียกใช้ method หรือ property ของ component ลูก
  @ViewChild(UserProfileComponent) userprofile!: UserProfileComponent;
  @ViewChild(ChildModalComponent) modal!: ChildModalComponent;
  // @viewchildren ใช้สำหรับเรียกใช้ method หรือ property ของ component ลูก
  @ViewChildren('myListBox') QueryListMyBox!: QueryList<ElementRef<HTMLDivElement>>;
  currentUserId = 1;
  triggerChild() {
    console.log(this.userprofile.userId);
    this.userprofile.changeUser();
    console.log(this.userprofile.userId);
  }
  openModal() {
    this.modal.open();
  }
  changeColor() {
    if (this.box.nativeElement.style.backgroundColor === 'red') {
      this.box.nativeElement.style.backgroundColor = 'blue';
    } else {
      this.box.nativeElement.style.backgroundColor = 'red';
    }
  }
  changeColorAll() {
    this.QueryListMyBox.forEach((box) => {
      if (box.nativeElement.style.backgroundColor === 'red') {
        box.nativeElement.style.backgroundColor = 'green';
      }
      else if (box.nativeElement.style.backgroundColor === 'green') {
        box.nativeElement.style.backgroundColor = 'blue';
      }
      else if (box.nativeElement.style.backgroundColor === 'blue') {
        box.nativeElement.style.backgroundColor = 'red';
      }
      else {
        box.nativeElement.style.backgroundColor = 'red';
      }
    });
  }
}

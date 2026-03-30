import { Component, signal } from '@angular/core';
import { TextBox } from '../../utils/components/text-box/text-box';
import { ThaiBathPipe } from '../../utils/pipes/thai-bath-pipe';
import { ChnageColor } from '../../utils/directives/chnage-color';
import { CanComponentDeactivate } from '../../utils/interface/CanComponentDeactivate';
import { Observable, of } from 'rxjs';


@Component({
  selector: 'app-home-page',
  imports: [TextBox, ThaiBathPipe, ChnageColor],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements CanComponentDeactivate {
  //fix types and initial value
  username = signal(<string>(""))
  email = signal(<string>(""))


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
  canConfirm = (): Observable<boolean> => {

    return of(false)
  }

  onChange() {
    console.log("add username")
    this.username.set("banane")
  }
  onUpdate() {
    this.username.update((value) => value + "banane")
    this.email.set(this.username() + "@gmail.com")
  }
  onClearName() {
    this.username.set('')
  }
  onChangeStyles() {
    if (this.username() != "")
      return false;
    return true;
  }
  onChangeColor() {
    if (this.username() != "")
      return 'green'
    return 'red'
  }
  callFunction(newName: string) {
    this.username.set(newName);
  }
}

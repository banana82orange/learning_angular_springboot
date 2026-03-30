import { Component, Input, SimpleChanges, ChangeDetectionStrategy, inject, ChangeDetectorRef, signal, input } from '@angular/core';
import { UserService } from '@services/user.service';
import { MatButtonModule } from '@angular/material/button';
import { TestInjectService } from './subcomponent/test-inject-service/test-inject-service';
@Component({
  selector: 'app-user-profile-component',
  imports: [MatButtonModule, TestInjectService],
  templateUrl: './user-profile-component.html',
  styleUrl: './user-profile-component.css',
  providers: [UserService],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserProfileComponent {
  private cd = inject(ChangeDetectorRef);
  private userService = inject(UserService);
  @Input() userId: number = 0;
  userIdSignal = input<number>(0);
  constructor() {
    this.userService.setTag('user-profile-component');
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['userId']) {
      const oldVal = changes['userId'].previousValue;
      const newVal = changes['userId'].currentValue;

      console.log(`เปลี่ยนจาก ID ${oldVal} เป็น ${newVal}`);
      this.loadUserData(newVal);
    }
  }

  loadUserData(id: number) {
    this.cd.markForCheck();
  }
  changeUser() {
    this.userId = this.userId + 1;
    this.cd.markForCheck();
  }
  changeUserService() {
    this.userService.setNumber(1);
  }
}

import { Component, OnInit, signal, inject } from '@angular/core';
import { UserProfileComponent } from '../../components/user-profile-component/user-profile-component';
// import { UserService } from '@services/user.service'; // ถ้าใช้ @services inject 
import { UserService } from '../../services/user.service'; // ถ้าใช้ @services inject หรือ ใน constructor
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-mainpage',
  imports: [UserProfileComponent, MatButtonModule, TranslatePipe],
  templateUrl: './mainpage.html',
  styleUrl: './mainpage.css',
})
export class Mainpage implements OnInit {
  private route = inject(ActivatedRoute);
  private translateService = inject(TranslateService);
  // private userService = inject(UserService);
  constructor(private userService: UserService) {
    this.userService.setTag('mainpage');
  }

  // currentUserId = signal<number>(1);
  currentUserId = 1;

  changeUser() {
    // this.currentUserId = this.currentUserId === 1 ? 2 : 1;
    this.currentUserId = this.currentUserId + 1;
  }
  changeUserService() {
    // this.userService.setNumber(1);
    this.userService.setNumber(1);
  }

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      console.log('data from resolve', data);
    });
    const data = this.route.snapshot.paramMap.get('data');
    console.log('data:', data);
  }

  canDeactivate() {
    if (this.currentUserId === 1) {
      console.log('mainpage canDeactivate', this.currentUserId);
      return false;
    }
    console.log('mainpage canDeactivate', this.currentUserId);
    return true;
  }
  getText() {
    console.log('getText', this.translateService.instant('app.hello', { value: 'World' }));
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { MockUserService } from '../../service/mock-user-service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { UserService } from '../../service/UserService';
import { toSignal } from '@angular/core/rxjs-interop';
import { User } from '../../model/user.model';


@Component({
  selector: 'app-simple-page',
  imports: [CommonModule, AsyncPipe],
  templateUrl: './simple-page.html',
  styleUrl: './simple-page.css',
})
export class SimplePage {
  userService = inject(MockUserService)
  userService_withDefauleValue = inject(UserService);
  users$ = this.userService.getUsers();

  user = toSignal(this.userService_withDefauleValue.getUser(1), {
    initialValue: { id: 0, name: 'Loading...', bio: '' } as User
  });


}

import { Component, inject } from '@angular/core';
// import { UserService } from '../../../../services/user.service';
import { UserService } from '@services/user.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-test-inject-service',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './test-inject-service.html',
  styleUrl: './test-inject-service.css',
})
export class TestInjectService {
  private userService = inject(UserService);


  updateUserService() {
    this.userService.setNumber(1);
  }
}

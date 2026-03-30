import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, timer, of } from 'rxjs';
import { map, switchMap, catchError, first } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

export function usernameAvailableValidator(): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const username = control.value;

    if (!username) return of(null);

    // 1. ใช้ timer เพื่อหน่วงเวลาก่อนเริ่มทำงาน (Debounce)
    return timer(1000).pipe(
      // 2. switchMap จะยกเลิก Request เก่าทันทีถ้ามีการพิมพ์ตัวใหม่เข้ามา
      switchMap(() => {
        console.log(username, 'username');
        // return http.get<boolean>(`/api/check-user?email=${username}`);

        // จำลอง Logic การเช็ค
        const existingUsers = ['admin@test.com', 'angular@test.com', 'root@test.com'];
        const isTaken = existingUsers.includes(username.toLowerCase());

        return of(isTaken ? { usernameTaken: true } : null);
      }),
      // 3. สำคัญมาก: Async Validator ต้องส่งค่าออกมาตัวเดียวแล้วจบ (Complete)
      first(),
      catchError(() => of(null)) // ถ้า API พัง ให้ถือว่าผ่านไปก่อน (หรือจัดการตามความเหมาะสม)
    );
  };
}
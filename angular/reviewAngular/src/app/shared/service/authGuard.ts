import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root',
})
export class AuthGuard {
    private role = signal<string>('');
    private isLogin = signal<boolean>(false);
    canActivate() {
        if (this.role() === 'admin') {
            return true;
        }
        return false;
    }

    setRole(role: string) {
        this.role.set(role);
    }

    getRole() {
        return this.role();
    }
}
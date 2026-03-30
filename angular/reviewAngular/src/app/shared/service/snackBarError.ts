import { inject, Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn: 'root',
})
export class SnackBarError {
    private readonly snackBar = inject(MatSnackBar);
    constructor() { }

    showError(message: string, type: 'error' | 'success' | 'warning' | 'info') {
        this.snackBar.open(message, 'Close', {
            duration: 2000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: type === 'error' ? ['red-snackbar'] : type === 'success' ? ['green-snackbar'] : type === 'warning' ? ['yellow-snackbar'] : ['blue-snackbar'],
        });
    }
}
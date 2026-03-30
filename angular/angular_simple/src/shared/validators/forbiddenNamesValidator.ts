import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const forbiddenNamesValidator: ValidatorFn = (
    control: AbstractControl): ValidationErrors | null => {
    const forbidden = ['admin', 'root'].includes(control.value?.toLowerCase());
    return forbidden ? { forbiddenName: { value: control.value } } : null;
};
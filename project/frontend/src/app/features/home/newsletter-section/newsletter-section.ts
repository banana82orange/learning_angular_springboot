import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-newsletter-section',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './newsletter-section.html',
  styleUrl: './newsletter-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterSectionComponent {
  emailControl = new FormControl('', [Validators.required, Validators.email]);
  submitted = false;

  submit() {
    if (this.emailControl.valid) {
      this.submitted = true;
    } else {
      this.emailControl.markAsTouched();
    }
  }
}

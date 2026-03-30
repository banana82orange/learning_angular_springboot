import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ButtonIconPipe } from '../../pipes/button-icon.pipe';

enum BUTTON_ICON_TYPE {
  VIEW = "VIEW",
  EDIT = "EDIT",
  CANCEL = "CANCEL",
  ACTIVE = "ACTIVE",
  EXPORT = "EXPORT"
}

@Component({
  selector: 'app-sit-button-icon',
  templateUrl: './sit-button-icon.component.html',
  styleUrls: ['./sit-button-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    ButtonIconPipe,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ]
})
export class SitButtonIconComponent {
  @Input() type!: BUTTON_ICON_TYPE | string;
  @Input() permission!: boolean;
  @Input() tooltip!: string;
  @Input() btnStyle: any = null;
  @Input() btnClass: any = null;
  @Input() iconStyle: any = null;
  @Input() iconClass: any = null;

  @Output() btnClick: EventEmitter<any> = new EventEmitter();

  click(): void {
    if (!this.permission) {
      return;
    }

    this.btnClick.emit();
  }
}

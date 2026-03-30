import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { Permission } from "../../common/models/permission";
import { SnackbarService } from "../../services/snackbar.service";
enum BUTTON_TYPE {
  SEARCH = "S",
  ADD = "A",
  VIEW = "V",
  EDIT = "E",
  EXPORT = "EX",
  SEARCH_EXPORT = "S-EX",
  UPLOAD = "U",
}

@Component({
  selector: "app-sit-button",
  templateUrl: "./sit-button.component.html",
  styleUrls: ["./sit-button.component.scss"],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatButtonModule],
})
export class SitButtonComponent {
  @Input() page!:
    | BUTTON_TYPE.SEARCH
    | BUTTON_TYPE.ADD
    | BUTTON_TYPE.VIEW
    | BUTTON_TYPE.EDIT
    | BUTTON_TYPE.EXPORT
    | BUTTON_TYPE.UPLOAD
    | BUTTON_TYPE.SEARCH_EXPORT
    | string;
  @Input() permission!: Permission;
  @Output() btnSearch = new EventEmitter();
  @Output() btnClear = new EventEmitter();
  @Output() btnSave = new EventEmitter();
  @Output() btnCancel = new EventEmitter();
  @Output() btnEdit = new EventEmitter();
  @Output() btnClose = new EventEmitter();
  @Output() btnExport = new EventEmitter();
  @Output() btnSubmit = new EventEmitter();
  @Output() btnBack = new EventEmitter();

  constructor(
    public translate: TranslateService,
    public snackbar: SnackbarService,
  ) { }

  closeSnackbar() {
    this.snackbar?.getSnackbar().dismiss();
  }
}

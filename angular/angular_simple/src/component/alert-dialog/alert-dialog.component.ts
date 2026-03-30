import { Component, Inject, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { MatDividerModule } from "@angular/material/divider";
import { AlertDialogData } from "./models/alert-dialog-data";

@Component({
  selector: "app-alert-dialog",
  templateUrl: "./alert-dialog.component.html",
  styleUrls: ["./alert-dialog.component.scss"],
  standalone: true,
  imports: [MatDividerModule, MatDialogModule, MatButtonModule],
})
export class AlertDialogComponent implements OnInit {
  constructor(
    private _dialogRef: MatDialogRef<AlertDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
  ) {}

  data!: AlertDialogData;

  ngOnInit() {
    this.dialogRef.disableClose = true;
    this.data = { ...this._data };

    if (!this.data.closeLabel) {
      this.data.closeLabel = "Close";
    }
    if (!this.data.description) {
      this.data.description = "undefined";
    }
  }

  get dialogRef() {
    return this._dialogRef;
  }
}

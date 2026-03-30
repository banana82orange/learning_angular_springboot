import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'sit-label',
  templateUrl: './sit-label.component.html',
  styleUrls: ['./sit-label.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone:true,
  imports:[
    CommonModule
  ]
})
export class SitLabelComponent implements OnInit {
  @Input('require') require: boolean|string= false;
  constructor() {}
  ngOnInit(): void {
  }
}

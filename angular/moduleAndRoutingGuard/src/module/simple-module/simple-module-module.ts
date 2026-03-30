import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Components1 } from '../../components/components1/components1';
import { Components2 } from '../../components/components2/components2';

@NgModule({
  declarations: [Components1, Components2],
  imports: [CommonModule],
  exports: [],
  providers: []

})
export class SimpleModuleModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Table } from './pages/table/table';

const routes: Routes = [
  { path: '', component: Table }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TableRoutingModule { }

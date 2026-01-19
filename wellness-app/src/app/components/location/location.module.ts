import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MaterialModule } from '../../material.module';
import { LocationComponent } from './location.component';

const routes: Routes = [
  { path: '', component: LocationComponent }
];

@NgModule({
  declarations: [LocationComponent],
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule.forChild(routes)
  ]
})
export class LocationModule { }

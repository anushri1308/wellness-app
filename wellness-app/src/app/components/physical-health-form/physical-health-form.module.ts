import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { PhysicalHealthFormComponent } from './physical-health-form.component';

const routes: Routes = [
  { path: '', component: PhysicalHealthFormComponent }
];

@NgModule({
  declarations: [PhysicalHealthFormComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterModule.forChild(routes)
  ]
})
export class PhysicalHealthFormModule { }

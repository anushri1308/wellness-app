import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MentalHealthFormComponent } from './mental-health-form.component';

const routes: Routes = [
  { path: '', component: MentalHealthFormComponent }
];

@NgModule({
  declarations: [MentalHealthFormComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterModule.forChild(routes)
  ]
})
export class MentalHealthFormModule { }

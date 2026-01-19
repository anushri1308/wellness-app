import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./components/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'physical-health',
    loadChildren: () => import('./components/physical-health-form/physical-health-form.module').then(m => m.PhysicalHealthFormModule)
  },
  {
    path: 'mental-health',
    loadChildren: () => import('./components/mental-health-form/mental-health-form.module').then(m => m.MentalHealthFormModule)
  },
  {
    path: 'contact',
    loadChildren: () => import('./components/contact/contact.module').then(m => m.ContactModule)
  },
  {
    path: 'location',
    loadChildren: () => import('./components/location/location.module').then(m => m.LocationModule)
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

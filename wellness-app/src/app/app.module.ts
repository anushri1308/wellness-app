import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

import { physicalHealthReducer } from './store/reducers/physical-health.reducer';
import { mentalHealthReducer } from './store/reducers/mental-health.reducer';
import { PhysicalHealthEffects } from './store/effects/physical-health.effects';
import { MentalHealthEffects } from './store/effects/mental-health.effects';

import { MaterialModule } from './material.module';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule,
    StoreModule.forRoot({
      physicalHealth: physicalHealthReducer,
      mentalHealth: mentalHealthReducer
    }),
    EffectsModule.forRoot([PhysicalHealthEffects, MentalHealthEffects]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

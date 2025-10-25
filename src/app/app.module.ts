import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarModule } from './layout/navbar/navbar.module';
import { CarteleraComponent } from './pages/cartelera/cartelera.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { DetallesComponent } from './pages/detalles/detalles.component';
import { HomeComponent } from './pages/home/home.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MaterialModule } from './material/material.module';
import { SpinnerComponent } from './shared/spinner/spinner.component';
import { SpinnerInterceptorService } from '../app/shared/interceptors/spinner-interceptor.service';

import { CarouselComponent } from './components/carousel/carousel.component';
import { SeriesComponent } from './pages/series/series.component';
import { PeliculasComponent } from './pages/peliculas/peliculas.component';
import { MiListaComponent } from './pages/mi-lista/mi-lista.component';
import { ModalComponent } from './shared/modal/modal.component';
import { FooterComponent } from './layout/footer/footer.component';
import { BuscarComponent } from './pages/buscar/buscar.component';

@NgModule({
  declarations: [
    AppComponent,
    CarteleraComponent,
    DetallesComponent,
    HomeComponent,
    // LoginComponent,
    // RegisterComponent,
    SpinnerComponent,
    CarouselComponent,
    SeriesComponent,
    PeliculasComponent,
    MiListaComponent,
    ModalComponent,
    FooterComponent,
    BuscarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    NavbarModule,
    ReactiveFormsModule,
    FormsModule,
    MaterialModule
  ],
  providers: [
    provideAnimationsAsync(),
        {
      provide: HTTP_INTERCEPTORS,
      useClass: SpinnerInterceptorService,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

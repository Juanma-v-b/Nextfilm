import { NgModule } from '@angular/core';
import { ExtraOptions, RouterModule, Routes } from '@angular/router';
import { CarteleraComponent } from './pages/cartelera/cartelera.component';
import { DetallesComponent } from './pages/detalles/detalles.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthGuard } from './core/auth/guards/auth.guard';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { SeriesComponent } from './pages/series/series.component';
import { PeliculasComponent } from './pages/peliculas/peliculas.component';
import { MiListaComponent } from './pages/mi-lista/mi-lista.component';
import { BuscarComponent } from './pages/buscar/buscar.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'series',
    component: SeriesComponent
  },
  {
    path: 'peliculas',
    component: PeliculasComponent
  },
  {
    path: 'milista',
    component: MiListaComponent
  },
  {
    path: 'buscar',
    component: BuscarComponent
  },
  {
    path: 'detalles/:id/:type',
    component: DetallesComponent
  }
];

const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'enabled', // Resetea el scroll al top al cambiar de página
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

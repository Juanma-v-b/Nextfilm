import { Component, OnInit } from '@angular/core';
import { CarteleraService } from '../../services/cartelera/cartelera.service';
import { ResultMovie } from '../../interfaces/movies.interface';

@Component({
  selector: 'app-peliculas',
  templateUrl: './peliculas.component.html',
  styleUrl: './peliculas.component.css'
})
export class PeliculasComponent implements OnInit{

    constructor(private carteleraService: CarteleraService) {}

    ngOnInit(): void {
      this.carteleraService.getActionMovies().subscribe((res) => {
        this.actionMovies = res;
      });

      this.carteleraService.getAnimatedMovies().subscribe((res) => {
        this.animatedMovies = res;
      });

      this.carteleraService.getComedyMovies().subscribe((res) => {
        this.comedyMovies = res;
      });

      this.carteleraService.getNetflixOriginalMovies().subscribe((res) => {
        this.netflixMovies = res;
      });

      this.carteleraService.getRomanceMovies().subscribe((res) => {
        this.romanceMovies = res;
      });

      this.carteleraService.getRecentMovies().subscribe((res) => {
        this.recentMovies = res;
      });

      this.carteleraService.getFantasyMovies().subscribe((res) => {
        this.fantasticMovies = res;
      });

    }

    // Lista de series de Drama
    actionMovies: ResultMovie[] = [];

    // Lista de series de Drama
    animatedMovies: ResultMovie[] = [];

    // Lista de series de Drama
    comedyMovies: ResultMovie[] = [];

    // Lista de series de Drama
    netflixMovies: ResultMovie[] = [];

    // Lista de series de Drama
    romanceMovies: ResultMovie[] = [];

    // Lista de series de Drama
    recentMovies: ResultMovie[] = [];

    // Lista de series de Drama
    fantasticMovies: ResultMovie[] = [];


    get collectionSections() {
      return [
        {
          title: 'Películas Acción',
          collection: this.actionMovies,
          isMovie: true,
        },
        {
          title: 'Películas Netflix Originals',
          collection: this.netflixMovies,
          isMovie: true,
        },
        {
          title: 'Películas Animadas',
          collection: this.animatedMovies,
          isMovie: true,
        },
        {
          title: 'Películas Recientes',
          collection: this.recentMovies,
          isMovie: true,
        },
        {
          title: 'Películas Comedia',
          collection: this.comedyMovies,
          isMovie: true,
        },
        {
          title: 'Películas Romance',
          collection: this.romanceMovies,
          isMovie: true,
        },
        {
          title: 'Películas Fantasía',
          collection: this.fantasticMovies,
          isMovie: true,
        },
      ];
    }

}

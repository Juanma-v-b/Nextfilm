import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CarteleraService } from '../../services/cartelera/cartelera.service';
import { ResultMovie } from '../../interfaces/movies.interface';
import { debounceTime, fromEvent, map, take } from 'rxjs';
import { Genre } from '../../interfaces/genres.interface';
import {ThemePalette} from '@angular/material/core';

export interface ChipColor {
  name: string;
  color: ThemePalette;
}

@Component({
  selector: 'app-cartelera',
  standalone: false,
  templateUrl: './cartelera.component.html',
  styleUrl: './cartelera.component.css'
})
export class CarteleraComponent implements OnInit, AfterViewInit{

  constructor(private carteleraService: CarteleraService){}

    // Control de la expansión del panel (Mat-acordion)
    panelOpenState = false;

    // Slider, valores Min y Max
    minValue = 0;
    maxValue = 10;

    // Array de Géneros
    genres: Genre[] = [];

    // Id de Género seleccionado
    currentGenreId?: number;

    // Búsqueda por título
    currentTitle?: string;

    // Array de peliculas
    movies: ResultMovie[] = [];

    // Array de peliculas con los filtros aplicados
    filteredMovies: ResultMovie[] = [];

    // Boolean para saber si hay peliculas o no
    isMovies: boolean = true;

    // Selecciono la barra de búsqueda
    @ViewChild('searchInput') searchInput!: ElementRef;

  // Debounce para la barra de búsqueda, esribe un titulo y cuando dejas de escribir, a los 300milisegundos hace la busqueda solo
  ngAfterViewInit(): void {
    fromEvent(this.searchInput.nativeElement, 'keyup').pipe(
      debounceTime(300),
      map((event: any) => event.target.value)
    ).subscribe(value => {
      this.currentTitle = value;
      this.applyFilters();
    });
  }

  ngOnInit(): void {
    this.carteleraService
      .getRecentMovies()
      .subscribe((res) => {
        this.movies = res;
        this.filteredMovies = this.movies;
      });

      this.carteleraService.getGenresMovies()
      .pipe(
        map((res) => res.genres))
      .subscribe((res) => {
        this.genres = res;
       });
  }


  // Si se selecciona un Género, elijo ese género como el actual y llamo a la función de filtrar
  onGenreChange(genreId?: number) {
    this.currentGenreId = genreId;
    this.applyFilters();
  }

  // Cuando el slider cambia, entonces llama a la función de filtrar
  onRatingChange() {
    this.applyFilters();
  }

  // Control de estados de los filtros
  applyFilters() {
    this.filteredMovies = this.movies;

    // Filtrar por género
    if (this.currentGenreId !== undefined) {
      this.filteredMovies = this.filteredMovies.filter(movie =>
        movie.genre_ids.includes(this.currentGenreId!)
      );
    } else{
      this.filteredMovies = this.movies;
    }

    // Filtrar por rating
    this.filteredMovies = this.filteredMovies.filter(movie =>
      movie.vote_average >= this.minValue && movie.vote_average <= this.maxValue
    );

    // Filtrar por título (solo si hay búsqueda)
    if (this.currentTitle && this.currentTitle.trim() !== "") {
      const lowerTitle = this.currentTitle.toLowerCase();
      this.filteredMovies = this.filteredMovies.filter(movie =>
        movie.title.toLowerCase().includes(lowerTitle) ||
        movie.original_title.toLowerCase().includes(lowerTitle)
      );
    }

    // Booleana para saber si hay o no peliculas
    this.isMovies = this.filteredMovies.length > 0;
  }

  resetFilter(){
    // Limpiar el input de búsqueda
    this.searchInput.nativeElement.value = "";
    this.currentTitle = "";

    // Resetear filtros de género y rating
    this.currentGenreId = undefined;
    this.minValue = 0;
    this.maxValue = 10;

    // Volver a aplicar filtros (en este caso, se mostrarán todas las pelis)
    this.applyFilters();
  }


}

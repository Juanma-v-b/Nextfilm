import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Movie, ResultMovie } from '../../interfaces/movies.interface';
import { CarteleraService } from '../../services/cartelera/cartelera.service';
import { animate, style, transition, trigger } from '@angular/animations';
import { ResultTv } from '../../interfaces/tv.interface';
import { ModalService } from '../../shared/modal/modal.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  animations: [
    // Animación de entrada y salida con fade
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [animate('300ms', style({ opacity: 0 }))]),
    ]),
  ],
})
export class HomeComponent implements OnInit {
  constructor(
    private carteleraService: CarteleraService,
    private modalService: ModalService,
  ) {}
  isSmallScreen: boolean = false;
  isXSmallScreen: boolean = false;

  @HostListener('window:resize')
  onResize() {
    this.isSmallScreen = window.innerWidth <= 768;
    this.isXSmallScreen = window.innerWidth <= 480;
  }

  // Lista de películas
  recentMovies: ResultMovie[] = [];

  // Lista de películas
  recentTV: ResultTv[] = [];

  // Lista de películas
  popularTV: ResultTv[] = [];

  // Lista de series populares
  horrorMovie: ResultMovie[] = [];

  // Lista de series populares
  animeTV: ResultTv[] = [];

  get collectionSections() {
    return [
      {
        title: 'Series Recientes',
        collection: this.recentTV,
        isMovie: false,
      },
      {
        title: 'Series Populares',
        collection: this.popularTV,
        isMovie: false,
      },
      {
        title: 'Películas Recientes',
        collection: this.recentMovies,
        isMovie: true,
      },
      {
        title: 'Películas de Fantasía',
        collection: this.horrorMovie,
        isMovie: true,
      },
      {
        title: 'Dibujos Animados',
        collection: this.animeTV,
        isMovie: false,
      },
    ];
  }

  // Índice del slide actual en el carrusel
  currentSlideIndex: number = 0;

  // Identificadores para intervalos y timeouts
  private autoSlideInterval: any;

  // Película sobre la que el usuario tiene el cursor
  currentHoveredMovie: Movie | null = null;

  // Referencia al carrusel trending
  @ViewChild('carouselTrending') carouselTrending!: ElementRef;

  ngOnInit(): void {
    this.onResize(); // check on load

    this.startAutoSlide();

    this.carteleraService.getRecentMovies().subscribe((res) => {
      this.recentMovies = res;
    });

    this.carteleraService.getRecentTV().subscribe((res) => {
      this.recentTV = res;
    });

    this.carteleraService.getPopularTV().subscribe((res) => {
      this.popularTV = res;
    });

    this.carteleraService.getFantasyMovies().subscribe((res) => {
      this.horrorMovie = res;
    });

    this.carteleraService.getAnimeTV().subscribe((res) => {
      this.animeTV = res;
    });
  }

  getTitle(item: ResultMovie | ResultTv): string {
    return 'name' in item ? 'serie' : 'pelicula';
  }

  // Manda los datos al modal del trailer
  sendData(type: string, id: number) {
    this.modalService.setData({
      id: id,
      type: type,
    });
  }

  // Iniciar el carrusel automático
  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  // Detiene el intervalo del carrusel automático
  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  // Avanza al siguiente slide de la lista de películas.
  // Si ya está en el último slide, vuelve al primero (comportamiento circular).
  nextSlide(): void {
    this.currentSlideIndex =
    (this.currentSlideIndex + 1) % this.recentMovies.length;
    this.resetAutoSlide();
  }

  // Retrocede al slide anterior de la lista de películas.
  // Si ya está en el primer slide, va al último (comportamiento circular).
  // Usa suma con el total de películas para evitar índices negativos.
  prevSlide(): void {
    this.currentSlideIndex =
      (this.currentSlideIndex - 1 + this.recentMovies.length) %
      this.recentMovies.length;
    this.resetAutoSlide();
  }

  // Va directamente a una pelicula específica y reinicia el intervalo
  goToSlide(index: number): void {
    this.currentSlideIndex = index;
    this.resetAutoSlide();
  }

  // Detiene el intervalo del carrusel automático y lo vuelve a activar desde el indice actual para evitar que se los indices se vuelvan locos, al hacer esto evitamos que el intervalo siga por donde iba y nuestro dot seleccionado se quede atrás, así lo que hacemos es seleccionar un Dot, y reiniciar el slider desde ese dot
  resetAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }

  // Método para mejorar el rendimiento del *ngFor usando trackBy con el ID de cada película
  trackByMovieId(index: number, movie: any): number {
    return movie.id;
  }

}

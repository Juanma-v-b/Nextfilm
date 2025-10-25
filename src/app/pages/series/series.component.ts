import { Component, OnInit } from '@angular/core';
import { ResultTv } from '../../interfaces/tv.interface';
import { CarteleraService } from '../../services/cartelera/cartelera.service';

@Component({
  selector: 'app-series',
  templateUrl: './series.component.html',
  styleUrl: './series.component.css',
})
export class SeriesComponent implements OnInit{
  constructor(private carteleraService: CarteleraService) {}

  ngOnInit(): void {
    this.carteleraService.getCrimeTV().subscribe((res) => {
      this.thrillerTV = res;
    });

    this.carteleraService.getComedyTV().subscribe((res) => {
      this.comedyTV = res;
    });

    this.carteleraService.getActionAdventureTV().subscribe((res) => {
      this.actionTV = res;
    });

    this.carteleraService.getDocumentaryTV().subscribe((res) => {
      this.documentaryTV = res;
    });

    this.carteleraService.getKoreanTV().subscribe((res) => {
      this.koreanTV = res;
    });

    this.carteleraService.getNetflixOriginals().subscribe((res) => {
      this.netflixTV = res;
    });





    this.carteleraService.getRecentTV().subscribe((res) => {
      this.recentTV = res;
    });

    this.carteleraService.getPopularTV().subscribe((res) => {
      this.popularTV = res;
    });

    this.carteleraService.getAnimeTV().subscribe((res) => {
      this.animeTV = res;
    });
  }

  // Lista de series Originales de Netflix
  netflixTV: ResultTv[] = [];

  // Lista de series Documentales
  documentaryTV: ResultTv[] = [];

  // Lista de series de Drama
  actionTV: ResultTv[] = [];

  // Lista de series de Comedia
  comedyTV: ResultTv[] = [];

  // Lista de series de Crimen o Thriller
  thrillerTV: ResultTv[] = [];

  // Lista de series adolescentes
  koreanTV: ResultTv[] = [];



  // Lista de series recientes
  recentTV: ResultTv[] = [];

  // Lista de series populares
  popularTV: ResultTv[] = [];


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
        title: 'Series Animadas',
        collection: this.animeTV,
        isMovie: false,
      },
      {
        title: 'Series Acción',
        collection: this.actionTV,
        isMovie: false,
      },
      {
        title: 'Series Coreanas',
        collection: this.koreanTV,
        isMovie: false,
      },
      {
        title: 'Series Comedia',
        collection: this.comedyTV,
        isMovie: false,
      },
      {
        title: 'Series Thriller',
        collection: this.thrillerTV,
        isMovie: false,
      },
      {
        title: 'Series Documentales',
        collection: this.documentaryTV,
        isMovie: false,
      },
      {
        title: 'Series Originales Netflix',
        collection: this.netflixTV,
        isMovie: false,
      },
    ];
  }
}

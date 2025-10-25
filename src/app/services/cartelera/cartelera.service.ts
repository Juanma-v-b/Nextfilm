import { computed, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { Movie, Movies, ResultMovie } from '../../interfaces/movies.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Trailers } from '../../interfaces/trailers.interface';
import { Genres } from '../../interfaces/genres.interface';
import { environment } from '../../../environments/environment';
import { ResultTv, Tv } from '../../interfaces/tv.interface';


export interface MovieAndTv {
  adult:             boolean;
  backdrop_path:     string;
  first_air_date?:   string;   // Ojo: en películas es `release_date`
  release_date?:     string;   // Así cubres ambos
  genre_ids:         number[];
  id:                number;
  media_type:        'movie' | 'tv';
  title?:            string;   // Para movies
  name?:             string;   // Para series
  origin_country?:   string[]; // Solo en series
  original_language: string;
  original_name?:    string;
  original_title?:   string;
  overview:          string;
  popularity:        number;
  poster_path:       string;
  vote_average:      number;
  vote_count:        number;
}



@Injectable({
  providedIn: 'root',
})

export class CarteleraService {
  constructor(private http: HttpClient) {}

  baseUrl: string = environment.baseUrl;
  movies = signal<ResultMovie[]>([]);

  searchQuery: string = '';

  // Para pelis de netflix: &with_watch_providers=8

  getAnimatedMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<ResultMovie>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&with_genres=16&watch_region=ES&sort_by=popularity.desc&vote_average.gte=7`
      )
      .pipe(map((res: any) => res.results.slice(0, 12)));
  }

  getComedyMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&with_genres=35&watch_region=ES&sort_by=popularity.desc&release_date.lte=2025-06-29&release_date.gte=2018-07-01&vote_average.gte=7.5&without_genres=16`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getActionMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&with_genres=28&watch_region=ES&sort_by=popularity.desc&release_date.lte=2024-06-21&release_date.gte=2023-07-01&vote_average.gte=7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getNetflixOriginalMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&with_networks=213&watch_region=ES&sort_by=popularity.desc&release_date.lte=2025-06-20&release_date.gte=2018-01-01&vote_average.gte=6.7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getRomanceMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&with_genres=10749&watch_region=ES&sort_by=popularity.desc&release_date.lte=2025-06-20&release_date.gte=2018-01-01&vote_average.gte=7.3`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getRecentMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&watch_region=ES&vote_average.gte=7.4&sort_by=popularity.desc&with_release_type=3|2&release_date.lte=2025-07-01&release_date.gte=2025-01-01`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getFantasyMovies(): Observable<ResultMovie[]> {
    return this.http
      .get<Movies>(
        `${this.baseUrl}/tmdb/discover/movie?language=es-ES&region=ES&with_genres=14&watch_region=ES&vote_average.gte=7.8&release_date.lte=2025-06-21&release_date.gte=2018-01-01`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  // Series

  getRecentTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&region=ES&watch_region=ES&sort_by=popularity.desc&with_release_type=3|2&first_air_date.lte=2025-06-21&first_air_date.gte=2024-06-01&vote_average.gte=7.3`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getPopularTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&region=ES&sort_by=vote_count.desc&watch_region=ES&vote_average.gte=7.8&vote_count.gte=500&first_air_date.gte=2020-01-01`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getAnimeTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_genres=16&sort_by=popularity.desc&first_air_date.lte=2025-06-21&first_air_date.gte=2000-01-01&vote_average.gte=7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getComedyTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_genres=35&watch_region=ES&sort_by=vote_count.desc&first_air_date.lte=2025-06-21&first_air_date.gte=2000-01-01&vote_average.gte=7&vote_count.gte=200`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getCrimeTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_genres=80&watch_region=ES&sort_by=popularity.desc&vote_average.gte=7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getActionAdventureTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_genres=10768&watch_region=ES&sort_by=popularity.desc&first_air_date.lte=2025-06-21&first_air_date.gte=2010-01-01&vote_average.gte=7.7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getDocumentaryTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_genres=99&watch_region=ES&sort_by=popularity.desc&vote_average.gte=7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getKoreanTV(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_origin_country=KR&watch_region=ES&sort_by=popularity.desc&vote_average.gte=7`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getNetflixOriginals(): Observable<ResultTv[]> {
    return this.http
      .get<Tv>(
        `${this.baseUrl}/tmdb/discover/tv?language=es-ES&with_networks=213&sort_by=popularity.desc&vote_average.gte=7.4`
      )
      .pipe(map((res) => res.results.slice(0, 12)));
  }

  getMovieById(id: number): Observable<ResultMovie> {
    const url = `${this.baseUrl}/tmdb/movie/${id}?language=es-ES`;
    return this.http.get<ResultMovie>(url);
  }

  getTvById(id: number): Observable<ResultTv> {
    const url = `${this.baseUrl}/tmdb/tv/${id}?language=es-ES`;
    return this.http.get<ResultTv>(url);
  }

  // Dependiendo si es serie o peli pasar params por Url, PENDIENTE

  // getMovieVideos(id: number): Observable<Trailers> {
  //   return this.http.get<Trailers>(`${this.baseUrl}/tmdb/movie/${id}/videos`);
  // }

  // getTvVideos(id: number): Observable<Trailers> {
  //   return this.http.get<Trailers>(`${this.baseUrl}/tmdb/tv/${id}/videos`);
  // }

  getMovieVideos(id: number): Observable<Trailers> {
    return this.http.get<Trailers>(`${this.baseUrl}/tmdb/movie/${id}/videos?language=es-ES`);
  }

  getTvVideos(id: number): Observable<Trailers> {
    return this.http.get<Trailers>(`${this.baseUrl}/tmdb/tv/${id}/videos?language=es-ES`);
  }

  getMovieCredits(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/tmdb/movie/${id}/credits?`);
  }

  getTvCredits(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/tmdb/tv/${id}/credits?`);
  }

  getGenresMovies() {
    return this.http.get<Genres>(
      `${this.baseUrl}/tmdb/genre/movie/list?language=es`
    );
  }


  setSearchQuery(query: string){
    this.searchQuery = query;
  }

  getSearchQuery(): string{
   return this.searchQuery;
  }


  getMoviesAndTvShows(query: string) {
    return this.http.get<MovieAndTv[]>(
      `${this.baseUrl}/tmdb/search?q=${encodeURIComponent(query)}`
    ).pipe(
    map((results: MovieAndTv[]) =>
      Array.isArray(results)
        ? results.filter(item =>
            item.vote_average >= 6.5 &&
            item.vote_count >= 50
          )
        : [] // Si no es array, devolvemos vacío para que no reviente
    )
  );
  }

}

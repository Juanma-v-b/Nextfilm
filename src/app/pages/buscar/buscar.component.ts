import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CarteleraService, MovieAndTv } from '../../services/cartelera/cartelera.service';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.component.html',
  styleUrl: './buscar.component.css'
})
export class BuscarComponent implements OnInit, AfterViewInit{

  lista: MovieAndTv[] = [];
  isSearchFocused: boolean = false;
  searchValue: string = '';
  @ViewChild('searchInput') searchInput!: ElementRef;


  constructor(
    private carteleraService:CarteleraService
  ){}

  ngOnInit(): void {
    this.searchValue = this.carteleraService.getSearchQuery();
    this.search(this.searchValue);
  }

  ngAfterViewInit(): void {
    this.searchInput.nativeElement.value = this.searchValue;
  }

  search(query: string){
    this.carteleraService.getMoviesAndTvShows(query).subscribe((res: MovieAndTv[])=>{
      this.lista = res;
    })
  }

  getType(item: MovieAndTv): string {
    return item.title ? 'pelicula' : 'serie';
  }

}

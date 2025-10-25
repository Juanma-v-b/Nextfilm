import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ResultTv } from '../../interfaces/tv.interface';
import { ResultMovie } from '../../interfaces/movies.interface';
import { Router } from '@angular/router';
import { ModalService } from '../../shared/modal/modal.service';

@Component({
  selector: 'app-mi-lista',
  templateUrl: './mi-lista.component.html',
  styleUrl: './mi-lista.component.css'
})
export class MiListaComponent implements OnInit{

   constructor(private router: Router, private modalService: ModalService) {}


    miLista: any[] = [];

    ngOnInit(): void {
      this.miLista = JSON.parse(localStorage.getItem('mi-lista') || '[]');
    }

    isInFavorite(item: ResultMovie | ResultTv): boolean{
      return this.miLista.some(favoriteItem => favoriteItem.id === item.id);
    }

    // Método para mejorar el rendimiento del *ngFor usando trackBy con el ID de cada película
    trackByMovieId(index: number, movie: any): number {
      return movie.id;
    }

    getTitle(item: ResultMovie | ResultTv): string {
      return 'name' in item ? item.name : item.title;
    }

    // Manda los datos al modal del trailer
    sendData(type: string, id: number) {
      this.modalService.setData({
        id: id,
        type: type,
      });
    }

    getDate(item: ResultMovie | ResultTv): any {
      return 'first_air_date' in item ? item.first_air_date : item.release_date;
    }

    getType(item: ResultMovie | ResultTv): string {
      return 'name' in item ? 'serie' : 'pelicula';
    }

    navigate(action: string, item: ResultMovie | ResultTv) {

      let isInFavoriteList = this.miLista.some(favoriteItem => favoriteItem.id === item.id);

      if (action === 'detalles') {
        this.router.navigate([`${action}/`, item.id, this.getType(item)]);
      } else if (action === 'trailer') {
        this.router.navigate([`${action}/`, item.id]);
      }

      if (action === 'mi-lista' && !isInFavoriteList) {
        this.miLista.push(item);
        localStorage.setItem('mi-lista', JSON.stringify(this.miLista));
      } else if(action === 'mi-lista' && isInFavoriteList){
        this.miLista = this.miLista.filter(fav => fav.id !== item.id);
        localStorage.setItem('mi-lista', JSON.stringify(this.miLista));
      }

    }

    @Input() title: string = '';
    @Input() collection2: (ResultMovie | ResultTv)[] = [];
    @Input() isMovie: boolean = false;

}

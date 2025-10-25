import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CarteleraService, MovieAndTv } from '../../services/cartelera/cartelera.service';
import { Movie, ResultMovie } from '../../interfaces/movies.interface';
import { SafeResourceUrl } from '@angular/platform-browser';
import { ResultTv } from '../../interfaces/tv.interface';
import { ModalService } from '../../shared/modal/modal.service';

@Component({
  selector: 'app-detalles',
  standalone: false,
  templateUrl: './detalles.component.html',
  styleUrl: './detalles.component.css',
})
export class DetallesComponent implements OnInit {
  pelicula: any;
  id: number = 0;
  type: string = '';
  isMovie: boolean = false;
  credits: any;

  endpointUrl: string = "https://image.tmdb.org/t/p/original";

  constructor(
    private route: ActivatedRoute,
    private carteleraService: CarteleraService,
    private modalService: ModalService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.type = this.route.snapshot.params['type'];

    if (this.type === 'serie') {
      this.isMovie = false;
      this.carteleraService.getTvById(this.id).subscribe((res: ResultTv) => {
        console.log(res);
        this.pelicula = res;
        this.carteleraService.getTvCredits(this.id).subscribe((res: any)=>{
        console.log(res);
        this.credits = res.cast;
        });

      });
    } else {
      this.isMovie = true;
      this.carteleraService.getMovieById(this.id).subscribe((res: ResultMovie) => {
        console.log(res);
        this.pelicula = res;
        this.carteleraService.getMovieCredits(this.id).subscribe((res: any)=>{
        console.log(res);
        this.credits = res.cast;
        });
      });
    }
  }

 getTitle(item: ResultMovie | ResultTv | undefined): string {
  if (!item) return 'Sin título';
  return 'name' in item ? item.name : item.title;
}

  getType(item: MovieAndTv): string {
    return item.title ? 'pelicula' : 'serie';
  }

  // Manda los datos al modal del trailer
  sendData(type: string, id: number) {
    this.modalService.setData({
      id: id,
      type: type,
    });
  }


}

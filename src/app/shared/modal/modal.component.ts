import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Result, Trailers } from '../../interfaces/trailers.interface';
import { CarteleraService } from '../../services/cartelera/cartelera.service';
import { ActivatedRoute } from '@angular/router';
import { ModalService } from './modal.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
})
export class ModalComponent implements OnInit {
  // Id de la película
  id: number = 0;
  type: string = '';

  isModalActive: boolean = false;
   @ViewChild('modal') modalRef!: ElementRef;

  // Posición inicial del modal
  top = 0;
  left = 0;

  // Variables internas para arrastre
  isDragging = false;
  offsetX = 0;
  offsetY = 0;

  isMobile : boolean = false;
  isSmallVersion : boolean = false;
  activeClass: string = '';


  // Array de trailers
  resultados: Result[] = [];

  // Video seleccionado
  selectedVideo: Result | null = null;

  // Url segura para el iframe
  safeVideoUrl: SafeResourceUrl | null = null;

  // Boolean para mostrar el loader
  isLoading: boolean = true;

  // Mensaje de error en caso de fallo
  errorMessage: string | null = null;

  constructor(
    private carteleraService: CarteleraService,
    private modalService: ModalService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
  ) {
    this.checkScreenSize(); // Verifica tamaño al iniciar
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {
    this.isMobile = window.innerWidth < 720;

    if(this.isMobile) this.activeClass = "modal-md";

  }

  // Clase para tamaño sm o md
  setActiveClass(clase: string): void {
    this.activeClass = clase;

    if(clase === 'modal-md'){
      this.top = 0;
      this.left = 0;
       // Activa la sombra del modal
        this.modalService.setBackground(true);
    } else if(clase === 'modal-sm'){
      const modal = this.modalRef.nativeElement;

      const modalWidth = modal.offsetWidth;
      const modalHeight = modal.offsetHeight;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Reutilizando tus variables de posición
      this.left = viewportWidth - modalWidth - 50;
      this.top = viewportHeight - 350;

       // Desactiva la sombra del modal
        this.modalService.setBackground(false);
    }

  }

  ngOnInit(): void {
    // Obtiene el ID
    this.modalService.trailerData$.subscribe((data) => {
      if (data) {

        this.isModalActive = true;

        const { id, type } = data;
        this.id = id;
        this.type = type;

        this.loadMovieTrailers();

        if(this.activeClass === "modal-sm"){
          return;
        }
        // Activa la sombra del modal
        this.modalService.setBackground(true);
      }
    });
  }

  loadMovieTrailers(): void {
    // Se activa la bandera de carga
    this.isLoading = true;

    // Se limpia cualquier error previo
    this.errorMessage = null;

    if (this.type === 'pelicula') {
      this.carteleraService.getMovieVideos(this.id).subscribe({
        next: (res: Trailers) => {
          // Filtra los videos para obtener solo los tráilers de YouTube
          this.resultados = res.results.filter(
            (video) => video.site === 'YouTube' && video.type === 'Trailer'
          );

          // Si hay tráilers disponibles, selecciona el primero por defecto
          if (this.resultados.length > 0) {
            this.selectedVideo = this.resultados[0];
            // Genera la URL segura para incrustar el video
            this.safeVideoUrl = this.getSafeVideoUrl(this.selectedVideo.key);
          } else this.errorMessage = "error";

          this.isLoading = false; // Se desactiva la bandera de carga
        },
      });
    } else {
      this.carteleraService.getTvVideos(this.id).subscribe({
        next: (res: Trailers) => {

          // console.log(res);

          // Filtra los videos para obtener solo los tráilers de YouTube
          this.resultados = res.results.filter(
            (video) => video.site === 'YouTube' && video.type === 'Trailer'
          );

          // Si hay tráilers disponibles, selecciona el primero por defecto
          if (this.resultados.length > 0) {
            this.selectedVideo = this.resultados[0];
            // Genera la URL segura para incrustar el video
            this.safeVideoUrl = this.getSafeVideoUrl(this.selectedVideo.key);
          } else this.errorMessage = "error";

          this.isLoading = false; // Se desactiva la bandera de carga
        },
      });
    }
  }

  // Cambia el video seleccionado
  selectVideo(video: Result): void {
    this.selectedVideo = video;
    this.safeVideoUrl = this.getSafeVideoUrl(video.key); // Actualiza la URL del video
  }

  // Devuelve una URL segura para incrustar el video de YouTube
  getSafeVideoUrl(videoKey: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=0&rel=0&modestbranding=1`
    );
  }

  // Devuelve la URL de la miniatura del video de YouTube
  getThumbnailUrl(videoKey: string): string {
    return `https://img.youtube.com/vi/${videoKey}/mqdefault.jpg`;
  }




  closeModal(){
    this.isModalActive = false;
    this.activeClass = "modal-md"
    this.top = 0;
    this.left = 0;
     // Desactiva la sombra del modal
        this.modalService.setBackground(false);
  }

  /**
   * Inicia el arrastre al hacer clic en la barra superior del modal
   */
  startDrag(event: MouseEvent) {
    if(this.activeClass !== "modal-sm"){
      return;
    }
    this.isDragging = true;
    this.offsetX = event.clientX - this.left;
    this.offsetY = event.clientY - this.top;
    event.preventDefault(); // evita selección de texto
  }

  /**
   * Se ejecuta mientras el usuario arrastra el mouse
   */
  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;
    this.left = event.clientX - this.offsetX;
    this.top = event.clientY - this.offsetY;
  }

  /**
   * Finaliza el arrastre al soltar el botón del mouse
   */
  @HostListener('document:mouseup')
  stopDrag() {
    this.isDragging = false;
  }

}

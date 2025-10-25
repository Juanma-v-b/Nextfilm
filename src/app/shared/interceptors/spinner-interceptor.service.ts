import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../services/spinner.service';

@Injectable({
  providedIn: 'root'
})
export class SpinnerInterceptorService implements HttpInterceptor {

  constructor(private spinnerService: SpinnerService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // const urlVerifyToken = 'https://8rkrz.wiremockapi.cloud/verifyToken';

    // Solo mostrar el spinner si la URL coincide
    // if (req.url === urlVerifyToken) {
    // }
    this.spinnerService.show();  // Muestra el spinner

    // La respuesta de la petición
    return next.handle(req).pipe(
      finalize(() => {
        // Cuando la respuesta termina, ocultamos el spinner
        this.spinnerService.hide();
        // if (req.url === urlVerifyToken) {
        // }
      })
    );
  }
}

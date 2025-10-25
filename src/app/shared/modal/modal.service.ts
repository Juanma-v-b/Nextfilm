import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  constructor() {}

  private _trailerData = new BehaviorSubject<any>(''); // o Subject si no se quiere valor inicial
  trailerData$ = this._trailerData.asObservable();

  setData(data: any) {
    this._trailerData.next(data);
  }

  private _backgroundActive = new BehaviorSubject<boolean>(false);
  backgroundActive$ = this._backgroundActive.asObservable();

  setBackground(status: boolean) {
    this._backgroundActive.next(status);
  }

}

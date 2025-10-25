import { Injectable, ComponentRef, Injector, ApplicationRef, ComponentFactoryResolver } from '@angular/core';
import { SpinnerComponent } from '../spinner/spinner.component';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
  private spinnerRef: ComponentRef<SpinnerComponent> | null = null;

  constructor(
    private injector: Injector,
    private appRef: ApplicationRef,
    private resolver: ComponentFactoryResolver
  ) {}

  show() {
    if (!this.spinnerRef) {
      const factory = this.resolver.resolveComponentFactory(SpinnerComponent);
      this.spinnerRef = factory.create(this.injector);

      this.appRef.attachView(this.spinnerRef.hostView);
      document.body.appendChild(this.spinnerRef.location.nativeElement);
    }
  }

  hide() {
    if (this.spinnerRef) {
      this.appRef.detachView(this.spinnerRef.hostView);
      this.spinnerRef.destroy();
      this.spinnerRef = null;
    }
  }
}

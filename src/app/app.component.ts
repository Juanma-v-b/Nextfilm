import { Component, OnDestroy, OnInit } from '@angular/core';
// import { Subscription } from 'rxjs';
import { ModalService } from './shared/modal/modal.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'NextFilm';

  isBackgroundActive: boolean = false;

  private subscription: any;

  constructor(private modalService: ModalService) {}

  ngOnInit(): void {
    this.subscription = this.modalService.backgroundActive$.subscribe(
      (statusBG) => {
        this.isBackgroundActive = statusBG;
      }
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

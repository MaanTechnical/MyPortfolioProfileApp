import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
private requestsInProgress = 0;
private loadingSubject = new BehaviorSubject<boolean>(false);

loading$ = this.loadingSubject.asObservable();
  constructor() { }


  show() {
    this.requestsInProgress++;
    if (this.requestsInProgress === 1) {
      this.loadingSubject.next(true);
    }
  }
  
hide() {
    if (this.requestsInProgress > 0) {
      this.requestsInProgress--;
    }
    if (this.requestsInProgress === 0) {
      this.loadingSubject.next(false);
    }
  }

}

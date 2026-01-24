import { inject, Injectable, InjectionToken } from '@angular/core';
import { PreloaderManager, PreloaderOptions } from '@org/preloader';
import { BehaviorSubject } from 'rxjs';

export const PRELOAD_OPTIONS = new InjectionToken<
  Omit<PreloaderOptions, 'update'>
>('PreloaderOptions');

@Injectable()
export class PreloaderService extends PreloaderManager {
  private _progress$ = new BehaviorSubject(0);
  public readonly progress$ = this._progress$.asObservable();

  constructor() {
    const options = inject(PRELOAD_OPTIONS);
    super({
      ...options,
      update: (data) => {
        this._progress$.next(data.progress);
      },
    });
  }
}

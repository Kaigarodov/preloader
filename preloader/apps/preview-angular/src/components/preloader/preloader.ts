import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { PRELOAD_OPTIONS, PreloaderService } from './preloader-service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './preloader.html',
  selector: 'app-preloader',
  providers: [
    PreloaderService,
    {
      provide: PRELOAD_OPTIONS,
      useValue: {
        minShowTime: 2000,
        maxShowTime: 5000,
        tick: 300,
      },
    },
  ],
})
export class Preloader {
  preloaderService = inject(PreloaderService);
}

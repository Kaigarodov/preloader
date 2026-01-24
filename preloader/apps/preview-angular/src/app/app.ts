import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Preloader } from '../components/preloader/preloader';

@Component({
  imports: [RouterModule, Preloader],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}

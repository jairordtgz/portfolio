import { Component } from '@angular/core';
import { RevealDirective } from '../../core/directives/reveal';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './about.html'
})
export class AboutComponent {}

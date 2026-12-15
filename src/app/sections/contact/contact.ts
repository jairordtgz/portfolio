import { Component } from '@angular/core';
import { RevealDirective } from '../../core/directives/reveal';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './contact.html'
})
export class ContactComponent {}

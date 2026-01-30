import { Component } from '@angular/core';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-react-web',
  standalone: true,
  templateUrl: './react-web.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReactWebComponent {}

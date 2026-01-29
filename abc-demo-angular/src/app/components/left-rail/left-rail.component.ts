import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-left-rail',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './left-rail.component.html'
})
export class LeftRailComponent {}

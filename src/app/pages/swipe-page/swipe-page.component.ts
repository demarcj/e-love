import { Component } from '@angular/core';
import { SwipeDeckComponent } from '../../swipe-deck/swipe-deck.component';

@Component({
  selector: 'app-swipe-page',
  standalone: true,
  imports: [SwipeDeckComponent],
  templateUrl: './swipe-page.component.html',
  styleUrl: './swipe-page.component.scss'
})
export class SwipePageComponent {}

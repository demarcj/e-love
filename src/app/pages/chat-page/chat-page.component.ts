import { Component } from '@angular/core';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  templateUrl: './chat-page.component.html',
  styleUrl: './chat-page.component.scss'
})
export class ChatPageComponent {
  readonly thread = [
    { id: 1, mine: false, text: 'Hey, how is your week going?' },
    { id: 2, mine: true, text: 'Pretty good. Found a new taco spot.' },
    { id: 3, mine: false, text: 'That sounds elite. Friday night there?' },
    { id: 4, mine: true, text: 'Deal. 7pm?' }
  ];
}

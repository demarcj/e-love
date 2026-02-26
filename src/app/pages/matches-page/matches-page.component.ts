import { Component } from '@angular/core';

@Component({
  selector: 'app-matches-page',
  standalone: true,
  templateUrl: './matches-page.component.html',
  styleUrl: './matches-page.component.scss'
})
export class MatchesPageComponent {
  readonly matches = [
    { id: 1, name: 'Avery', status: 'Online', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Mia', status: 'Sent you a message', imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Noah', status: 'Matched 2h ago', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Zoe', status: 'Typing...', imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80' }
  ];
}

import { Routes } from '@angular/router';
import { ChatPageComponent } from './pages/chat-page/chat-page.component';
import { MatchesPageComponent } from './pages/matches-page/matches-page.component';
import { ProfilePageComponent } from './pages/profile-page/profile-page.component';
import { SwipePageComponent } from './pages/swipe-page/swipe-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'swipe' },
  { path: 'swipe', component: SwipePageComponent },
  { path: 'matches', component: MatchesPageComponent },
  { path: 'chat', component: ChatPageComponent },
  { path: 'profile', component: ProfilePageComponent },
  { path: '**', redirectTo: 'swipe' }
];

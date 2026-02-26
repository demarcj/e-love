import { Component, HostListener, computed, signal } from '@angular/core';
import { Profile, ProfileCardComponent } from './profile-card.component';

type SwipeDirection = 'left' | 'right';

@Component({
  selector: 'app-swipe-deck',
  standalone: true,
  imports: [ProfileCardComponent],
  templateUrl: './swipe-deck.component.html',
  styleUrl: './swipe-deck.component.scss'
})
export class SwipeDeckComponent {
  private readonly swipeThreshold = 110;
  private readonly profilesSeed: Profile[] = [
    {
      id: 1,
      name: 'Avery',
      age: 26,
      location: 'Austin, TX',
      bio: 'Weekend climber, ramen hunter, and spontaneous road trip planner.',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
      interests: ['Climbing', 'Coffee', 'Live Music']
    },
    {
      id: 2,
      name: 'Mia',
      age: 24,
      location: 'Seattle, WA',
      bio: 'Bookstore dates, cozy cooking nights, and rainy hikes are my thing.',
      imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80',
      interests: ['Books', 'Baking', 'Hiking']
    },
    {
      id: 3,
      name: 'Noah',
      age: 29,
      location: 'San Diego, CA',
      bio: 'Sunset surfer who can teach you to make fresh tacos from scratch.',
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80',
      interests: ['Surfing', 'Food', 'Travel']
    },
    {
      id: 4,
      name: 'Zoe',
      age: 27,
      location: 'Brooklyn, NY',
      bio: 'Museum strolls by day, jazz bars by night. Always chasing good stories.',
      imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
      interests: ['Art', 'Jazz', 'Photography']
    },
    {
      id: 5,
      name: 'Kai',
      age: 28,
      location: 'Denver, CO',
      bio: 'Designer, snowboarder, and fan of tiny mountain-town diners.',
      imageUrl: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1000&q=80',
      interests: ['Snowboarding', 'Design', 'Dogs']
    }
  ];

  private pointerId: number | null = null;
  private startX = 0;
  private startY = 0;

  readonly profiles = signal<Profile[]>(this.profilesSeed);
  readonly currentIndex = signal(0);
  readonly dragX = signal(0);
  readonly dragY = signal(0);
  readonly animatingDirection = signal<SwipeDirection | null>(null);
  readonly likes = signal(0);
  readonly passes = signal(0);

  readonly visibleProfiles = computed(() => this.profiles().slice(this.currentIndex(), this.currentIndex() + 3));
  readonly activeProfile = computed(() => this.visibleProfiles()[0] ?? null);
  readonly badge = computed<'LIKE' | 'PASS' | null>(() => {
    if (this.animatingDirection() === 'right' || this.dragX() > 45) {
      return 'LIKE';
    }

    if (this.animatingDirection() === 'left' || this.dragX() < -45) {
      return 'PASS';
    }

    return null;
  });

  get topCardTransform(): string {
    const rotation = this.dragX() / 20;
    return `translate3d(${this.dragX()}px, ${this.dragY()}px, 0) rotate(${rotation}deg)`;
  }

  onPointerDown(event: PointerEvent): void {
    if (!this.activeProfile() || this.animatingDirection() || !event.isPrimary) {
      return;
    }

    this.pointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  onPointerMove(event: PointerEvent): void {
    if (this.pointerId !== event.pointerId || this.animatingDirection()) {
      return;
    }

    this.dragX.set(event.clientX - this.startX);
    this.dragY.set((event.clientY - this.startY) * 0.35);
  }

  onPointerUp(event: PointerEvent): void {
    if (this.pointerId !== event.pointerId || this.animatingDirection()) {
      return;
    }

    this.pointerId = null;

    if (this.dragX() > this.swipeThreshold) {
      this.commitSwipe('right');
      return;
    }

    if (this.dragX() < -this.swipeThreshold) {
      this.commitSwipe('left');
      return;
    }

    this.resetDrag();
  }

  swipeLeft(): void {
    this.commitSwipe('left');
  }

  swipeRight(): void {
    this.commitSwipe('right');
  }

  restartDeck(): void {
    this.currentIndex.set(0);
    this.likes.set(0);
    this.passes.set(0);
    this.resetDrag();
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.activeProfile() || this.animatingDirection()) {
      return;
    }

    const targetTag = (event.target as HTMLElement | null)?.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') {
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.swipeLeft();
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.swipeRight();
    }
  }

  private commitSwipe(direction: SwipeDirection): void {
    if (!this.activeProfile() || this.animatingDirection()) {
      return;
    }

    this.animatingDirection.set(direction);

    if (direction === 'right') {
      this.dragX.set(520);
      this.likes.update((value) => value + 1);
    } else {
      this.dragX.set(-520);
      this.passes.update((value) => value + 1);
    }

    this.dragY.set(-25);

    setTimeout(() => {
      this.currentIndex.update((value) => value + 1);
      this.animatingDirection.set(null);
      this.resetDrag();
    }, 260);
  }

  private resetDrag(): void {
    this.dragX.set(0);
    this.dragY.set(0);
  }
}

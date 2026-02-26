import { Component, signal } from '@angular/core';

interface PreferenceItem {
  key: string;
  label: string;
  enabled: boolean;
}

@Component({
  selector: 'app-profile-page',
  standalone: true,
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss'
})
export class ProfilePageComponent {
  readonly name = signal('Taylor');
  readonly age = signal(27);
  readonly bio = signal('Designer by day, matcha enthusiast by night. Always up for weekend city walks.');

  readonly preferences = signal<PreferenceItem[]>([
    { key: 'showAge', label: 'Show my age', enabled: true },
    { key: 'readReceipts', label: 'Read receipts', enabled: false },
    { key: 'travelMode', label: 'Travel mode', enabled: true },
    { key: 'notifications', label: 'Push notifications', enabled: true }
  ]);

  setName(value: string): void {
    this.name.set(value);
  }

  setAge(value: string): void {
    const parsed = Number(value);
    this.age.set(Number.isFinite(parsed) ? parsed : this.age());
  }

  setBio(value: string): void {
    this.bio.set(value);
  }

  togglePreference(key: string): void {
    this.preferences.update((items) =>
      items.map((item) => (item.key === key ? { ...item, enabled: !item.enabled } : item))
    );
  }
}

import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-boto',
  styleUrl: './boto.css',
  templateUrl: './boto.html',
})
export class Boto {
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);

  colors = computed(() =>
    this.variant() === 'primary' ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary',
  );
}
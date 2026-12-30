import { Component, computed, input, output } from '@angular/core';
import { Classe } from '../../models/classe';
import { Boto } from '../boto/boto';

@Component({
  imports: [Boto],
  selector: 'app-targeta-classe',
  styleUrl: './targeta-classe.css',
  templateUrl: './targeta-classe.html',
})
export class TargetaClasse {
  classe = input.required<Classe>();
  reserva = output<Classe>();
  lliures = computed(() => this.classe().places - this.classe().ocupades);
}
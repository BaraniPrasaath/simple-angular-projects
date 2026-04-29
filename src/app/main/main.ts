import { Component } from '@angular/core';
import { Currency } from '../currency/currency';
import { ReadInput } from '../read-input/read-input';
import { Events } from '../events/events';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-main',
  imports: [Counter, Events, ReadInput, Currency],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}

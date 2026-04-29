import { TestBed } from '@angular/core/testing';

import { GetCurrency } from './get-currency';

describe('GetCurrency', () => {
  let service: GetCurrency;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetCurrency);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

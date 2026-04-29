import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadInput } from './read-input';

describe('ReadInput', () => {
  let component: ReadInput;
  let fixture: ComponentFixture<ReadInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadInput],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Naruci } from './naruci';

describe('Naruci', () => {
  let component: Naruci;
  let fixture: ComponentFixture<Naruci>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Naruci]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Naruci);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

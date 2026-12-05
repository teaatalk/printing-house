import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientPrrepareProduct } from './client-prrepare-product';

describe('ClientPrrepareProduct', () => {
  let component: ClientPrrepareProduct;
  let fixture: ComponentFixture<ClientPrrepareProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientPrrepareProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientPrrepareProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

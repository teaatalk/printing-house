import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientProcurement } from './client-procurement';

describe('ClientProcurement', () => {
  let component: ClientProcurement;
  let fixture: ComponentFixture<ClientProcurement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientProcurement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientProcurement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

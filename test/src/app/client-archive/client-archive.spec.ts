import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientArchive } from './client-archive';

describe('ClientArchive', () => {
  let component: ClientArchive;
  let fixture: ComponentFixture<ClientArchive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientArchive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientArchive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

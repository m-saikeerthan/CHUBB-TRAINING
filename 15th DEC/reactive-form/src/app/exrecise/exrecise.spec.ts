import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Exrecise } from './exrecise';

describe('Exrecise', () => {
  let component: Exrecise;
  let fixture: ComponentFixture<Exrecise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exrecise],
    }).compileComponents();

    fixture = TestBed.createComponent(Exrecise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';


describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ckeck intial temperature', () => {
    expect(component.temp).toBe(24);
  });

  it('should increment temperature', () => {
    component.increment();
    expect(component.temp).toBe(25);
  });

  it('should decrement temperature', () => {
    component.decrement();
    expect(component.temp).toBe(23);
  });

  it('increase twice and reset',()=>{
    component.increment();
    component.increment();
    expect(component.temp).toBe(26);
    component.reset();
    expect(component.temp).toBe(24);
  });

  it('should not increment above 30', () => {
    component.temp = 30;
    component.increment();
    expect(component.temp).toBe(30);
  });

  it('should not decrement below 16', () => {
    component.temp = 16;
    component.decrement();
    expect(component.temp).toBe(16);
  });

  it('should reset temperature to 24', () => {
    component.temp = 30;
    component.reset();
    expect(component.temp).toBe(24);
  });

  it('sholud increment when button is clicked', () => {
    let button=fixture.nativeElement.querySelector('#increment');
    button.click();
    fixture.detectChanges();
    let heading =fixture.nativeElement.querySelector('#temp');
    expect(heading.textContent.trim()).toBe('25');
  });

  it('sholud decrement when button is clicked', () => {
    let button=fixture.nativeElement.querySelector('#decrement');
    button.click();
    fixture.detectChanges();
    let heading =fixture.nativeElement.querySelector('#temp');
    expect(heading.textContent.trim()).toBe('23');
  });

  it('sholud reset when button is clicked', () => {
    fixture.detectChanges();
    const button=fixture.nativeElement.querySelector('#reset');
    button.click();
    fixture.detectChanges();
    const heading =fixture.nativeElement.querySelector('#temp');
    expect(heading.textContent.trim()).toBe('24');
  });

});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';
import { By } from '@angular/platform-browser';

describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ CounterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a default value of 0', () => {
    expect(component.value).toBe(0);
  });

  it('should increase the value by 1 when calling increment()', () => {
    component.increment();
    expect(component.value).toBe(1);
  });

  it('should update the HTML text to 1 when the Increment button is clicked', () => {
    const incrementButton = fixture.debugElement.query(By.css('button:first-of-type'));
    incrementButton.triggerEventHandler('click', null);
    fixture.detectChanges(); 

    const h1 = fixture.debugElement.query(By.css('h1')).nativeElement;
    expect(h1.textContent).toBe('1');
  });

  // Bonus Challenge: 
  it('should not let the counter go below 0 when calling decrement()', () => {
    component.value = 0;
    component.decrement();
    expect(component.value).toBe(0);
    component.value = 1;
    component.decrement();
    expect(component.value).toBe(0);
  });
});

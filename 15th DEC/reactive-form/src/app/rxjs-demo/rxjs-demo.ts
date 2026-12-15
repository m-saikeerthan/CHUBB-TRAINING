/*import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);
    subscriber.next(1480);

    subscriber.error('Connection to server lost');

  });

  observable.subscribe({

    next: price => {
      console.log('Current stock price:', price);
    },

    error: err => {
      console.log('Connection failed:', err);
    },

    complete: () => {
      console.log('Market closed');
    }

  });

}

}

import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    let observable = new Observable<number>(subscriber => {

      let timer = setInterval(() => {

        let temperature = Math.floor(Math.random() * 15) + 20;

        subscriber.next(temperature);

      }, 1000);

      return () => {
        clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
        console.log('Sensor stopped');
      };

    });

    this.subscription = observable.subscribe({

      next: temperature => {
        console.log('Temperature:', temperature);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

}

import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startCounter() {

    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(value => {

      this.counter.set(value + 1);

      console.log('Counter:', this.counter());

    });

  }

  stopCounter() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetCounter() {

    this.stopCounter();

    this.counter.set(0);

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() { // Lifecycle hook called when the component is destroyed

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopCounter();

  }

}*/


/*import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);
    subscriber.next(1480);

    subscriber.error('Connection to server lost');

  });

  observable.subscribe({

    next: price => {
      console.log('Current stock price:', price);
    },

    error: err => {
      console.log('Connection failed:', err);
    },

    complete: () => {
      console.log('Market closed');
    }

  });

}

}

import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    let observable = new Observable<number>(subscriber => {

      let timer = setInterval(() => {

        let temperature = Math.floor(Math.random() * 15) + 20;

        subscriber.next(temperature);

      }, 1000);

      return () => {
        clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
        console.log('Sensor stopped');
      };

    });

    this.subscription = observable.subscribe({

      next: temperature => {
        console.log('Temperature:', temperature);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

}

//of Keyword

import { Component, signal, OnDestroy } from '@angular/core';
import { of, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

    this.subscription = observable.subscribe({

      next: value => {
        console.log(value);
        this.counter.set(value);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
  


//for loop observable example
import { Component, signal, OnDestroy } from '@angular/core';
import { of, from, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

  let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

  let observable = from(employees);

  observable.subscribe({

    next: value => console.log(value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}

import { Component } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  subscription?: Subscription;

  startObservable() {

  console.log('Started');

  timer(5000).subscribe({

    next: value => console.log('Timer fired:', value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}


//map operator example
import { Component } from '@angular/core';
import { of, map } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      map(price => price + price * 0.18)

    ).subscribe(value => {

      console.log(value);

    });

  }

}


//filter operator example
import { Component } from '@angular/core';
import { of, filter, map } from 'rxjs';
@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {
  startObservable() {
    let observable = of (10, 15, 20, 25, 30, 35);
    observable.pipe(
        filter (value => value % 2 === 0)
    ).subscribe (value => {
        console.log(value);
    });
  }
}

//take operator example
import { Component } from '@angular/core';
import { of, take, interval } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    interval(1000).pipe(

      take(5)

    ).subscribe({
      next: value => console.log('Timer fired:', value),
      complete: () => console.log('Completed')
    });

  }

}

//map filter operator example
import { Component } from '@angular/core';
import { of, take, interval, map, filter } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    interval(1000).pipe(

      map(value => value*10),
      filter(value => value >20),
      take(5)

    ).subscribe({
      next: value => console.log('Timer fired:', value),
      complete: () => console.log('Completed')
    });

  }

}

// Subject example
import { Component } from '@angular/core';
import { of, take, interval, map, filter, Subject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    let subject = new Subject<number>();
    subject.subscribe (value => {
      console.log('Subscriber 1:', value); 
    });
    subject.next(10);
    subject.next(20);
    subject.subscribe (value => {
      console.log('Subscriber 2:', value);
    });
    subject.next(30);
    subject.next(40);
    subject.complete();

  }

}

// subject for normal
import { Component, OnDestroy } from '@angular/core';
import { Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  notifications = new Subject<string>();

  user1?: Subscription;
  user2?: Subscription;

  subscribeUser1() {

    this.user1?.unsubscribe();

    this.user1 = this.notifications.subscribe(message => {
      console.log('User 1:', message);
    });

  }

  subscribeUser2() {

    this.user2?.unsubscribe();

    this.user2 = this.notifications.subscribe(message => {
      console.log('User 2:', message);
    });

  }

  sendNotification() {

    this.notifications.next('New order received');

  }

  unsubscribeUser1() {

    this.user1?.unsubscribe();

  }

  unsubscribeUser2() {

    this.user2?.unsubscribe();

  }

  ngOnDestroy() {

    this.user1?.unsubscribe();
    this.user2?.unsubscribe();
    this.notifications.complete();

  }

}
  */

//Behaiour subject to get the latest value immediately upon subscription

import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    let subject = new BehaviorSubject<number>(0);

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.next(10);
    subject.next(20);

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(30);
    subject.next(40);

    subject.complete();

  }

}
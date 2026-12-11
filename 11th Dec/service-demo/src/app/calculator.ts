import { Service } from '@angular/core';

@Service()
export class Calculator {
    result : number = 0;

    add(a: number, b: number): number {
        this.result = a + b;
        return this.result;
    }
    multiply(a: number, b: number): number {
        this.result = a*b;
        return this.result;
    }
    divide(a:number,b:number):number{
        this.result = a/b;
        return this.result;
    }
    subtract(a: number, b: number): number {
        this.result = a - b;
        return this.result;
    }
}   

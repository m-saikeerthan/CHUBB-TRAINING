import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { POLICIES, Policy } from '../policies.data';

@Component({
  selector: 'app-policies',
  imports: [RouterLink],
  templateUrl: './policies.html',
  styleUrl: './policies.css'
})
export class Policies {
  policies: Policy[] = POLICIES;
}
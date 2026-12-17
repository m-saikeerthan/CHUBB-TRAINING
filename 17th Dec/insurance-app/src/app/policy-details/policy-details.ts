import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { POLICIES, Policy } from '../policies.data';

@Component({
  selector: 'app-policy-details',
  imports: [RouterLink],
  templateUrl: './policy-details.html',
  styleUrl: './policy-details.css'
})
export class PolicyDetails implements OnInit {
  policy: Policy | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.policy = POLICIES.find(p => p.id === id);
  }
}
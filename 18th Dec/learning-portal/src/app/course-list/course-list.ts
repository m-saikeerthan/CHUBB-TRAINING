import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Course {
  id: number;
  name: string;
  category: string;
  duration: string;
  fee: string;
}

@Component({
  selector: 'app-course-list',
  imports: [RouterLink],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList implements OnInit {
  private route = inject(ActivatedRoute);

  selectedCategory = 'All';

  allCourses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: '₹5,000' },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: '₹4,000' },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: '₹3,500' },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: '₹4,500' },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: '₹3,000' },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: '₹2,500' },
  ];

  filteredCourses: Course[] = [];

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.selectedCategory = params['category'] || 'All';

      if (this.selectedCategory === 'All') {
        this.filteredCourses = this.allCourses;
      } else {
        this.filteredCourses = this.allCourses.filter(
          (course) => course.category === this.selectedCategory
        );
      }
    });
  }
}
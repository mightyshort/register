import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-display',
  templateUrl: './display.page.html',
  styleUrls: ['./display.page.scss'],
  standalone: false,
})
export class DisplayPage implements OnInit {
  email: string = '';
  dob: string = '';
  city: string = '';
  hobby: string = '';
  gender: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.email = params['email'];
      this.dob = params['dob'];
      this.city = params['city'];
      this.hobby = params['hobby'];
      this.gender = params['gender'];
    });
  }
}

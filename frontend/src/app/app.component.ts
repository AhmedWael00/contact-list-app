import { Component, OnInit } from '@angular/core';
import { ContactService } from './contact.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.css'],
  standalone: false 
})
export class AppComponent implements OnInit {
  contacts: any[] = [];

  constructor(private contactService: ContactService) {}

  ngOnInit() {
    this.contactService.getContacts().subscribe(
      (data) => {
        this.contacts = data;
        console.log('Data fetched:', data);
      },
      (error) => {
        console.error('Error:', error);
      }
    );
  }
}
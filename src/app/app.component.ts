import { Component, NO_ERRORS_SCHEMA } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { userProfile } from './app.UserProfile';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [userProfile],
  template: `<h1>
      <li>CRUD example</li>
    </h1>
    <app-profile /> `,
  schemas: [NO_ERRORS_SCHEMA],
  styles: `
  h1{
    font-size: 100px;
    text-align:center;
  }

  `,
})
export class AppComponent {
  title = 'my_first_ang';
  taskTitle = '';
  isComolete = false;

  completeTask() {
    this.isComolete = true;
  }
}

//////this is a test

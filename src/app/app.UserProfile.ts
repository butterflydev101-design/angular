import {
  Component,
  output,
  signal,
  OnInit,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { ModelComponent } from './model/model.component';
import { UserService } from './userService';
import { AppModule } from './app.module';

export type User = {
  _id?: string;
  name: string;
  userId: string;
  password: string;
};

export type UserDto = {
  message: string;
  data: User[];
};

@Component({
  selector: 'app-profile',
  standalone: true,
  template: ` <div class="profile">
      <img src="Untitled.jpg" />
      <div class="create_button">
        <button type="button" (click)="createData()" class="button">
          create
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>userName</th>
            <th>UserId</th>
            <th>password</th>
            <th class="act" colspan="2">Action</th>
          </tr>
        </thead>
        <tbody>
          @for(user of users(); track user._id) {
          <tr>
            <td>{{ user.name }}</td>
            <td>{{ user.userId }}</td>
            <td>{{ user.password }}</td>
            <td>
              <button type="button" (click)="deleteData(user._id)">
                delete
              </button>
            </td>
            <td><button type="button" (click)="updateData()">udate</button></td>
          </tr>
          }

          <!-- } @empty {
                <td>No items</td>
              } -->
        </tbody>
      </table>
    </div>
    <app-model [onVisible]="this.onCreateVisible()"></app-model>`,
  schemas: [NO_ERRORS_SCHEMA],
  styles: `
    .profile {
        display: flex;
        justify-content: center;
    img {
        position: absolute;
        z-index: -1;
    }

    .create_button {
        display :flex;
        justify-content: center;
        position:absolute;

    }
        table{
        width:50%;
        text-align:center;
        margin-top:5rem;

        }
        .button {
            padding:0px;
            height:30px;
            margin-top:30px;
        }
    table,th,tr,td {
            border:1px solid black;
            border-collapse:collapse;
            tr:nth-child(even) {background-color: lightgrey;
            width: 70rem;
            text-align: center;
        }
    }

    }
.act {
    color:red
}`,
  imports: [ModelComponent, AppModule],
})
export class userProfile implements OnInit {
  onCreateVisible = signal<boolean>(false);
  users = signal<User[]>([]);
  id: string = '';
  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe((data: UserDto) => {
      this.users.set(data?.data);
    });
  }

  createData() {
    this.onCreateVisible.set(true);
    console.log(this.onCreateVisible());
  }

  deleteData(id:string | undefined) {
    this.userService.deleteUser(id).subscribe(() => {
      console.log('User Deleted');
    });
  }
  updateData() {}
}

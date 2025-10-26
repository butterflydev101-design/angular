import { Component, input, model, output, signal, OnInit} from '@angular/core';
// import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {MatIconModule} from '@angular/material/icon';
import { UserService } from '../userService';
import { User } from '../app.UserProfile';
import { userProfile } from '../app.UserProfile';


export type UserDto = {
  message : string,
  data : User[]
}

@Component({
  selector: 'app-model',
  imports: [MatSlideToggleModule,MatIconModule],
  standalone: true,
  template: `
  @if(onVisible() == true) {
    <div class="create_model">
      <div>
        <input type="text" placeholder="userName" #userNameRef>
      </div>
      <div>
        <input type="text" placeholder="userId" #userIdRef>
      </div>
      <div>
        <input type="text" placeholder="password" #passwordRef>
      </div>
      <div class='submit'>
        <button (click)="clickValue(userNameRef.value)">submit</button>
      </div>
      <div (click)="offModal()" class='cancel'>
        <mat-icon aria-hidden="false" aria-label="Example home icon" fontIcon="cancel" type="button"></mat-icon>
      </div>
      <div class="text">
        create the data
      </div>
  </div>
  } @else {
    <div></div>
  }

  `,
  styles : `.create_model {
        position: absolute;
        top: 23rem;
        left: 32rem;
        background-color: lightgray;
        padding: 3rem;
        .submit {
          display: flex;
          justify-content: center;
        }
          .cancel {
            position: absolute;
            top: 0rem;
            left: 16rem;
          }
        div{
          padding:1rem;
        }

        .text {
              position: absolute;
              top: 0rem;
              left: 4.5rem;
        }
  }`,
})

export class ModelComponent{
    onVisible = model<boolean>(false);
    closed = output<void>();
    users = signal<User[]>([])

      constructor(private userService: UserService) {}



  clickValue(value : string) {
    const postData : User= {
      'name': value,
      'userId' : value,
      'password' : value,
    };
    this.userService.createUser(postData).subscribe((response) => {
      console.log('User Created:', response)

    });

  }
    offModal() {
       this.closed.emit();
      this.onVisible.set(false);
  }
}

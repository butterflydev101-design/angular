import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import {provideHttpClient} from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [HttpClientModule, AppComponent], // <-- Add this
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}

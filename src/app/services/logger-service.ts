import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })

@Injectable()
export class LoggerService {

  log(msg: string) {
    console.log("Log: ", msg)
  }
}

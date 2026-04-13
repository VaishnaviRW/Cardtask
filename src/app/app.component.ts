import { Component } from '@angular/core';

import { postData } from './shared/consts/post';
import { Ipost } from './models/post';



import { skillDataArr } from './shared/consts/skills';
import { Iskills } from './models/skills';




@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'OurSecondProject';

  postsArr: Ipost[] = postData;
  
  skillsArr: Iskills[] = skillDataArr;
 
 
 
}

import { Component, Input, OnInit } from '@angular/core';
import { IPOST } from '../../modules/cardser';
import { SnackBarserviceService } from '../../service/snack-barservice.service';

@Component({
  selector: 'app-ganesh-dashboard',
  templateUrl: './ganesh-dashboard.component.html',
  styleUrls: ['./ganesh-dashboard.component.scss']
})
export class GaneshDashboardComponent implements OnInit {

  
   editObj!:IPOST

  @Input() getEdit!:Array<IPOST> 

PostArr:Array<IPOST>= [
  {
    id: '111',
    title: 'Angular',
    content: 'Angular is a powerful TypeScript-based framework used to build dynamic and scalable web applications.'
  },
  {
    id: '112',
    title: 'Express JS',
    content: 'Express JS is a lightweight web framework for Node JS that helps create APIs and web applications efficiently.'
  },
  {
    id: '113',
    title: 'React',
    content: 'React is a popular JavaScript library used for building interactive user interfaces and single-page applications.'
  },
  {
    id: '114',
    title: 'MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents for better scalability.'
  },
  {
    id: '115',
    title: 'Node Js',
    content: 'Node JS is a JavaScript runtime environment that allows developers to build fast server-side applications.'
  },
  {
    id: '116',
    title: 'TypeScript ',
    content:'TypeScript is a superset of JavaScript developed by Microsoft that adds static typing, interfaces, classes, decorators, and other advanced features to JavaScript.'
  }
];
  constructor(
    private _snackbar:SnackBarserviceService
  ) { }

  ngOnInit(): void {
  }

  getAddPost(post:IPOST){
    this.PostArr.push(post)
    this._snackbar.opensnackbar(`The Post ${post.title} is Added Successfully!!!`)
  }
  
  getRemovePost(removePost:string){
    let get_index=this.PostArr.findIndex(t=>t.id===removePost)
  let remove=  this.PostArr.splice(get_index,1)
    this._snackbar.opensnackbar(`The Post ${remove[0].title} is removed Successfully!!!`)
  }

  getEditPost(post:IPOST){
     this.editObj=post
  }

  onUpdatef(update:IPOST){
    let get_index=this.PostArr.findIndex(t=>t.id===update.id)
    this.PostArr[get_index]=update
  }


}

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IPOST } from '../../modules/cardser';
import { MatDialog ,MatDialogConfig} from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  
  
  @Input() getpost!:Array<IPOST>
isInEditMode:boolean=false
@Output() emitRemovePost:EventEmitter<string>=new EventEmitter<string>()
@Output() emitEditPost:EventEmitter<IPOST>=new EventEmitter<IPOST>()
  constructor(
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  OnRemove(removepost:string){
    let matConfig=new MatDialogConfig()
    matConfig.width='400px';
    matConfig.disableClose=true,
    matConfig.data=`Are you sure do you want to remove this post!!!`
    let newconfig=this._matDialog.open(GetConfirmComponent,matConfig)
    newconfig.afterClosed()
    .subscribe(isConfirmed=>{
      if(isConfirmed){
        this.emitRemovePost.emit(removepost)
      }
    })
  }

  OnEditPost(post:IPOST){
      this.emitEditPost.emit(post)
  }


}

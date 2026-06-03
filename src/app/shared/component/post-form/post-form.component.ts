import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPOST } from '../../modules/cardser';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  
  @Input() getEdit!:IPOST

isInEditMode:boolean=false

@Input() getpost!:Array<IPOST>

@ViewChild('cardform') cardform!:NgForm

@Output() emitAddPost:EventEmitter<IPOST>=new EventEmitter<IPOST>()
@Output() emitUpdatePost:EventEmitter<IPOST>=new EventEmitter<IPOST>()
  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEdit'].currentValue){
      this.cardform.form.patchValue(this.getEdit)
      this.isInEditMode=true
    }
  }

  ngOnInit(): void {
  }
  onsubmit(){
    if(this.cardform.valid){
      let New_post={
        ...this.cardform.value,
        Id:Date.now().toString()
      }
      this.emitAddPost.emit(New_post)
      this.cardform.reset()
    }
  }

  OnUpadetPost(){
    if(this.cardform.valid){
      let Upd_Obj:IPOST={
        ...this.cardform.value,
        id:this.getEdit.id
      }
        this.emitUpdatePost.emit(Upd_Obj)
        this.cardform.reset()
        this.isInEditMode=false
    }
  }

}

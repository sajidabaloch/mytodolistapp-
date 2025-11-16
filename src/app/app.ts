import { NgClass, NgFor } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
export interface TodoItem {
  Id:Number;
  Task:string;
  Completed:boolean
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgFor, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todoList: TodoItem [] = [];
 newTask: string = ''


 addTask():void{
if(this.newTask.trim() !== ''){
const newTodoItem : TodoItem = {
Id : Date.now(),
Task : this.newTask,
Completed:false
}
this.todoList.push(newTodoItem)
this.newTask = ''
 }
}
toggleCompleted(index :number):void{
console.log(index);
this.todoList[index].Completed = !this.todoList[index].Completed
console.log(this.todoList);


  
}
deleteTask(Id:Number):void{
  this.todoList = this.todoList.filter(item => item.Id !== Id)
  console.log(this.todoList);
  
}
}

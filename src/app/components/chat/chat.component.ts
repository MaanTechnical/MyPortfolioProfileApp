import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../../services/services/chat.service';

@Component({
selector: 'app-chat',
imports: [CommonModule, FormsModule],
templateUrl: './chat.component.html',
styleUrls: ['./chat.component.css']
})
export class ChatComponent {

message = '';
isOpen = false;

chatHistory: any[] = [];

constructor(private chatService: ChatService)
{
}

send()
{
if(!this.message.trim())
return;

const userMessage = this.message;

this.chatHistory.push({
type:'user',
text:userMessage
});

this.chatService
.sendMessage(userMessage)
.subscribe((res:any)=>{

this.chatHistory.push({
type:'bot',
text:res.response
});

});

this.message='';
}
}
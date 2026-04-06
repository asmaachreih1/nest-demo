import { Injectable } from '@nestjs/common';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}

@Injectable()
export class ContactService {
  private messages: ContactMessage[] = [];

  logMessage(data: Omit<ContactMessage, 'timestamp'>) {
    const payload = { ...data, timestamp: new Date() };
    this.messages.push(payload);
    console.log('New Contact Form Submission:', payload);
    return { success: true, message: 'Message received', payload };
  }
}

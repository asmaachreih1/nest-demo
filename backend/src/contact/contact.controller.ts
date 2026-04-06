import { Controller, Post, Body } from '@nestjs/common';
import { ContactService } from './contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  handleContact(@Body() body: any) {
    return this.contactService.logMessage({
      name: body.name,
      email: body.email,
      message: body.message
    });
  }
}

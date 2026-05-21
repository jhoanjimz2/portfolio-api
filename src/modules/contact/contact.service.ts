import { Injectable }       from '@nestjs/common';
import { PrismaService }    from '../../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateContactDto) {
    const contact = await this.prisma.contact.create({
      data: dto,
    });
    return { message: 'Message sent successfully', id: contact.id };
  }
}
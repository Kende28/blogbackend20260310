import { Injectable } from '@nestjs/common';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class BlogsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.blog.findMany({
      include: {
        author: {
          select: {
            username: true
          }
        }
      }
    });
  }

  findOne(id: number) {
    return this.prisma.blog.findUnique({where: { id }});
  }

  update(id: number, updateBlogDto: UpdateBlogDto) {
    return this.prisma.blog.update({where: { id }, data: updateBlogDto});
  }

  remove(id: number) {
    return this.prisma.blog.delete({where: { id }});
  }
}

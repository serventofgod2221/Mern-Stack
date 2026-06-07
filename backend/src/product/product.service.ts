import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class ProductService {
  constructor(
    private readonly prisma: PrismaService,
    // private readonly jwtService: JwtService,
  ) {}
  async create(data) {
    const product = await this.prisma.product.create({
      data: {
        ...data,
        userId: `${data.userId}`,
      },
    });

    return product;
  }

  async findData(userId, page, limit, search) {
    try {
      const totalCount = await this.prisma.product.count({
        where: {
          userId: userId,
          title: {
            contains: search,
            mode: 'insensitive',
          },
        },
      });

      const products = await this.prisma.product.findMany({
        where: {
          userId: userId,
          title: {
            contains: search,
            mode: 'insensitive',
          },
        },
        skip: (page - 1) * limit,
        take: limit,
      });

      return { items: products, totalCount };
    } catch (error) {
      return { error };
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, data: any) {
    console.log(data);

    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}

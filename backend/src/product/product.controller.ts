import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Query,
  UseGuards,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '../guards/auth.guard';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req, @Body() data: any) {
    // Access the user from the request object
    const user = req.user; // This will give you the user object attached by the JwtAuthGuard
    data['userId'] = user.userId;
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.productService.create(data);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findData(
    @Req() req,
    @Query('search') search: string = '',
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 6,
  ) {
    try {
      const user = req.user; // This will give you the user object attached by the JwtAuthGuard
      const result = await this.productService.findData(
        user.userId,
        page,
        limit,
        search,
      );
      return result;
    } catch (error) {
      return error;
    }
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.productService.findOne(+id);
  }

  @Patch(':id')
  // @UseGuards(JwtAuthGuard)
  update(@Param('id') id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(+id, updateProductDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.productService.remove(+id);
  }
}

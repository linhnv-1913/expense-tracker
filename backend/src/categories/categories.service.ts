import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CategoryType } from '@prisma/client';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  // Get all default categories (userId = null) and user's custom categories
  async findAll(userId?: string, type?: CategoryType) {
    return this.prisma.category.findMany({
      where: {
        OR: [
          { userId: null }, // Default categories
          { userId }, // User's custom categories
        ],
        ...(type && { type }), // Filter by type if provided
      },
      orderBy: [
        { userId: 'asc' }, // Default categories first
        { name: 'asc' },
      ],
    });
  }

  // Get a single category by ID
  async findOne(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
    });
  }

  // T129: Create custom category với validation (unique name per user)
  async create(userId: string, createCategoryDto: CreateCategoryDto) {
    const { name, icon, color, type } = createCategoryDto;

    // Check if name already exists for this user
    const existing = await this.prisma.category.findFirst({
      where: {
        userId,
        name,
        type,
      },
    });

    if (existing) {
      throw new BadRequestException(
        `Bạn đã có danh mục "${name}" cho loại giao dịch này`,
      );
    }

    return this.prisma.category.create({
      data: {
        name,
        icon,
        color,
        type,
        userId,
        isDefault: false,
      },
    });
  }

  // T130: Update category với check isDefault = false
  async update(
    id: string,
    userId: string,
    updateCategoryDto: UpdateCategoryDto,
  ) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException('Danh mục không tồn tại');
    }

    // Can't update default categories
    if (category.isDefault) {
      throw new ForbiddenException('Không thể sửa danh mục mặc định');
    }

    // Can't update other user's categories
    if (category.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền sửa danh mục này');
    }

    // Check name uniqueness if name is being changed
    if (updateCategoryDto.name && updateCategoryDto.name !== category.name) {
      const existing = await this.prisma.category.findFirst({
        where: {
          userId,
          name: updateCategoryDto.name,
          type: category.type,
          id: { not: id },
        },
      });

      if (existing) {
        throw new BadRequestException(
          `Bạn đã có danh mục "${updateCategoryDto.name}" cho loại giao dịch này`,
        );
      }
    }

    return this.prisma.category.update({
      where: { id },
      data: updateCategoryDto,
    });
  }

  // T131: Remove category với check has transactions và isDefault = false
  async remove(id: string, userId: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException('Danh mục không tồn tại');
    }

    // Can't delete default categories
    if (category.isDefault) {
      throw new ForbiddenException('Không thể xóa danh mục mặc định');
    }

    // Can't delete other user's categories
    if (category.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền xóa danh mục này');
    }

    // T135: Check if category has transactions
    const transactionCount = await this.prisma.transaction.count({
      where: { categoryId: id },
    });

    if (transactionCount > 0) {
      throw new ConflictException('Danh mục này còn giao dịch, không thể xóa');
    }

    return this.prisma.category.delete({
      where: { id },
    });
  }
}

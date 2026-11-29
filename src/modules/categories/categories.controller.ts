import { Controller, Get, Post, Body, Param, Res, HttpStatus } from '@nestjs/common'
import { type Response } from 'express'
import { CategoriesService } from './categories.service'
import { CreateCategoryDto, GetCategoryItem } from './category.dto'
import { handleNoContent } from 'shared/utils'

@Controller('/categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get()
  findAll() {
    return this.categoriesService.findAll()
  }

  @Get(':id')
  async findItem(
    @Param()
    params: GetCategoryItem,
    @Res({ passthrough: true }) res: Response
  ) {
    const data = await this.categoriesService.findItem(Number(params.id))
    return handleNoContent(res, data)
  }

  @Post()
  create(
    @Body()
    dto: CreateCategoryDto
  ) {
    return dto
  }
}

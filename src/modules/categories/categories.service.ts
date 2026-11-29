import { Injectable, HttpException, HttpStatus, HttpCode } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'
import { CategoriesRepository } from './categories.repository'
import { hasItem } from 'shared/utils'
@Injectable()
export class CategoriesService {
  constructor(
    private readonly logger: PinoLogger,
    private readonly repository: CategoriesRepository
  ) {
    this.logger.setContext(CategoriesService.name)
  }

  async findAll() {
    try {
      const data = await this.repository.getAll()

      return data
    } catch (e) {
      this.logger.error({ mes: 'error ', errorData: e })
      throw new HttpException('server error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  async findItem(id: number) {
    try {
      const data = await this.repository.getItem(id)
      
      return data
    } catch (e) {
      this.logger.error({ mes: 'error category by id ', errorData: e })
      throw new HttpException('server error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
}

import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common'
import { PinoLogger } from 'nestjs-pino'
import { Pool } from 'pg'

@Injectable()
export class CategoriesService {
  constructor(
    @Inject('DATABASE_POOL')
    private readonly pool: Pool,
    private readonly logger: PinoLogger
  ) {
    this.logger.setContext(CategoriesService.name)
  }

  async findAll() {
    try {
      const result = await this.pool.query('select * from post.categories')
      this.logger.info({ mes: 'get rows for categories', responseData: result.rows })
      return result.rows
    } catch (e) {
      this.logger.error({ mes: 'error ', errorData: e })
      throw new HttpException('server error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
}

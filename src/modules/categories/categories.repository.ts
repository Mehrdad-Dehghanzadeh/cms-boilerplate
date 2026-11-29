import { Injectable, Inject } from '@nestjs/common'
import { Pool } from 'pg'
import { PinoLogger } from 'nestjs-pino'
import format from 'pg-format'

@Injectable()
export class CategoriesRepository {
  constructor(
    @Inject('DATABASE_POOL')
    private readonly pool: Pool,
    private readonly logger: PinoLogger
  ) {
    this.logger.setContext(CategoriesRepository.name)
  }

  async getAll() {
    try {
      const result = await this.pool.query('select * from post.categories')
      this.logger.info({ mes: 'get rows for categories', responseData: result.rows })
      return result.rows
    } catch (e) {
      this.logger.error({ mes: 'Error Categories Repository ', errorData: e })
      throw e
    }
  }

  async getItem(id: number) {
    try {
      const query = format('select * from post.categories where id = %L', id)
      const result = await this.pool.query(query)
      this.logger.info({ mes: 'get category by id', responseData: result.rows })
      return result.rows
    } catch (e) {
      this.logger.error({ mes: 'Error Categories Repository get by id ', errorData: e })
      throw e
    }
  }
}

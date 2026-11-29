import { type Response } from 'express'
import { hasItem } from './arrays'
import { HttpStatus } from '@nestjs/common'

export function handleNoContent(res: Response, data: unknown) {
  if (data || hasItem(data)) {
    return data
  } else {
    res.status(HttpStatus.NO_CONTENT)
    return null
  }
}

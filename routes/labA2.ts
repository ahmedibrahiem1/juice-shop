import { type Request, type Response } from 'express'
import * as models from '../models/index'
export function labA (req: Request, res: Response) {
models.sequelize.query(`SELECT * FROM Users WHERE email = '${req.query.email}'`)
.then((rows: any) => res.json(rows))
}
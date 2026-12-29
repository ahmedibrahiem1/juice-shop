import { exec } from 'node:child_process'
import { type Request, type Response } from 'express'

export function labE (req: Request, res: Response) {
  exec('ping -c 1 ' + req.query.host, (_err, out) => res.send(out))
}
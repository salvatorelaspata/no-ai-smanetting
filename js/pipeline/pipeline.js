import { Transform, compose } from "node:stream";
import { createGunzip, createGzip } from "node:zlib";

const steps = {
    upper: () => new Transform({
        transform: (chunk, _, cb) => {
            this.push(chunk.toString().toUpperCase())
            cb()
        }
    }),
    lower: () => new Transform({
        transform: (chunk, _, cb) => {
            this.push(chunk.toString().toLowerCase())
            cb()
        }
    }),
    zip: () => createGzip(),
    unzip: () => createGunzip(),
    prefix: (p) => new Transform({
        transform: (chunk, _, cb) => {
            this.push(p + chunk.toString().toLowerCase())
            cb()
        }
    }),
}


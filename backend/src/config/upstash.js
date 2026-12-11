
import {Ratelimit} from "@upstash/ratelimit"
import { Redis } from '@upstash/redis'

import dotenv from "dotenv"

dotenv.config()

// crate a ratelimiter that allows 10 request per 20 seconds
const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(), 
    // only allow 10 request in 10 seconds
    limiter: Ratelimit.slidingWindow(10, "20 s")
})

export default ratelimit; 
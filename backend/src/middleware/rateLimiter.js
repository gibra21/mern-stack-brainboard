import ratelimit from "../config/upstash.js";

const rateLimiter = async (req,res,next) => {

    try {
        const {success} = await ratelimit.limit('my-rate-key')

        if(!success) {
            return res.status(429).json({message: 'too many request'})
        }
        // next() means app will run as expected
        next()
    } catch(error) {
        console.log('rate limit error', error)
        next(error);
    } 

}

export default rateLimiter; 
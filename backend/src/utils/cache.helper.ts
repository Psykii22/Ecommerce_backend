import redis from "../lib/redis.js";

//removed the old cached data whenever something changes

export const invalidateProductCache=async()=>{
    const keys =await redis.keys("products:*");
    if(keys.length>0){
        await redis.del(keys);
    }
};

export const invalidateCategoryCache=async()=>{
    const keys = await redis.keys("categories:*");
    if(keys.length>0){
        await redis.del(keys);
    }
};


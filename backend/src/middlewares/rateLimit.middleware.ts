import { rateLimit, ipKeyGenerator } from "express-rate-limit";
  import { RedisStore, type RedisReply } from "rate-limit-redis";
  import redis from "../lib/redis.js";
  import { getUserById } from "../utils/auth.helper.js";
import { Request } from "express";
  const sendRedisCommand = (...args: string[]): Promise<RedisReply> =>
    redis.call(args[0], ...args.slice(1)) as Promise<RedisReply>;

  export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
      success: false,
      message: "GlobalLimiterMessage: Too many requests. Please try again later,",
    },
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
      sendCommand: sendRedisCommand,
      prefix: "global:",
    }),
  });

  export const authLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 5,
    message: {
      success: false,
      message: "AuthLimiterMessage: Too many requests. Please try again later,",
    },
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
      sendCommand: sendRedisCommand,
      prefix: "auth:",
    }),
  });

  export const userLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,

    max: async (req: Request) => {
      const user = await getUserById(req.user.id);

      if (user?.role === "ADMIN") {
        return 6;
      }

      if (user?.role === "SELLER") {
        return 5;
      }

      return 4;
    },

    message: {
      success: false,
      message: "UserLimiterMessage: Rate limit exceeded for this account.",
    },
    standardHeaders: true,
    legacyHeaders: false,

    keyGenerator: (req: Request) => {
      // @ts-ignore
      return (req.user?.id as string) || ipKeyGenerator(req.ip);
    },

    store: new RedisStore({
      sendCommand: sendRedisCommand,
      prefix: "user:",
    }),
  });

  export const productLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 30,

    message: {
      success: false,
      message: "ProductLimiterMessage: Too many request. Please try again later",
    },

    standardHeaders: true,
    legacyHeaders: false,

    store: new RedisStore({
      sendCommand: sendRedisCommand,
      prefix: "product:",
    }),
  });

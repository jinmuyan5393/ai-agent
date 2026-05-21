import { Injectable, Module } from "@nestjs/common";

import { MysqlService } from "./mysql.service";

@Injectable()
export class RedisHooksService {
  getStatus(): "deferred" {
    return "deferred";
  }
}

/**
 * MVP note:
 * MySQL is the source of truth.
 * Redis is introduced later as infrastructure for caching, queueing,
 * and rate-control hooks once the MVP exits the in-memory phase.
 */
@Module({
  providers: [MysqlService, RedisHooksService],
  exports: [MysqlService, RedisHooksService],
})
export class DatabaseModule {}

import { Injectable } from "@nestjs/common";

@Injectable()
export class MysqlService {
  getConnectionLabel(): string {
    return "mysql-primary";
  }
}

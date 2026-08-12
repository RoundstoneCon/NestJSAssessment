import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthContextService {
  private currentUserId: number | undefined;

  setUser(id: number) {
    this.currentUserId = id;
  }

  getUserId() {
    return this.currentUserId;
  }
}

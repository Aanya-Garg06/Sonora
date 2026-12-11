import { EventEmitter } from "node:events";

type SonoraEvents = {
  "song:created": [songId: string, title: string];
  "user:registered": [userId: string, email: string];
};

class SonoraEventBus extends EventEmitter {
  emitSongCreated(songId: string, title: string): void {
    this.emit("song:created", songId, title);
  }
  emitUserRegistered(userId: string, email: string): void {
    this.emit("user:registered", userId, email);
  }
}

export const eventBus = new SonoraEventBus();
eventBus.on("song:created", (songId, title) => {
  console.info(`[Sonora Event] song:created id=${songId} title="${title}"`);
});
eventBus.on("user:registered", (userId, email) => {
  console.info(`[Sonora Event] user:registered id=${userId} email=${email}`);
});

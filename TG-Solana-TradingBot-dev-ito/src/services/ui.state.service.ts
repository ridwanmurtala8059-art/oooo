import redisClient from "./redis";

export type UiState = {
  screen_id: string;
  chat_id: number;
  message_id: number;
  context?: Record<string, any>;
};

const keyFor = (username: string) => `${username}_ui_state`;

export const UiStateService = {
  set: async (username: string, state: UiState, ttlSeconds = 15 * 60) => {
    const key = keyFor(username);
    await redisClient.set(key, JSON.stringify(state));
    await redisClient.expire(key, ttlSeconds);
  },

  get: async (username: string): Promise<UiState | null> => {
    const key = keyFor(username);
    const v = await redisClient.get(key);
    if (!v) return null;
    try {
      return JSON.parse(v) as UiState;
    } catch {
      return null;
    }
  },

  clear: async (username: string) => {
    const key = keyFor(username);
    await redisClient.del(key);
  },
};

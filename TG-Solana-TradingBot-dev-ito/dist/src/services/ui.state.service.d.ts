export type UiState = {
    screen_id: string;
    chat_id: number;
    message_id: number;
    context?: Record<string, any>;
};
export declare const UiStateService: {
    set: (username: string, state: UiState, ttlSeconds?: number) => Promise<void>;
    get: (username: string) => Promise<UiState | null>;
    clear: (username: string) => Promise<void>;
};
//# sourceMappingURL=ui.state.service.d.ts.map
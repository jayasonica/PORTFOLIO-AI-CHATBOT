
export const CHAT_POST = "/api/v1/chat";

export const SESSION_CREATE_POST = "/api/v1/sessions";
export const SESSION_GET = (sessionId) => `/api/v1/sessions/${sessionId}`;
export const SESSION_DELETE = (sessionId) => `/api/v1/sessions/${sessionId}`;
export const SESSION_CLEAR_POST = (sessionId) => `/api/v1/sessions/${sessionId}/clear`;

export const STATUS_GET = "/api/v1/status";

export const KNOWLEDGE_RELOAD_POST = "/api/v1/knowledge/reload";
export const KNOWLEDGE_SYNC_POST = "/api/v1/knowledge/sync";

export const SUGGESTIONS_GET = "/api/v1/suggestions";

export const HEALTH_GET = "/health";

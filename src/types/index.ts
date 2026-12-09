/**
 * Capability item from the /api/v1/capabilities endpoint
 */
export interface CapabilityItem {
  id: string;
  label: string;
  description: string;
  requires_auth: boolean;
  locked?: boolean;
}

/**
 * Category grouping from the /api/v1/capabilities endpoint
 */
export interface CapabilityCategory {
  id: string;
  label: string;
  order: number;
  capabilities: CapabilityItem[];
}

/**
 * Response shape from GET /api/v1/capabilities
 */
export interface CapabilitiesResponse {
  categories: CapabilityCategory[];
  is_authenticated: boolean;
  login_url?: string;
  resource_context?: { slug: string; title: string };
  welcome_message?: string;
}

/**
 * Analytics event from AccessQABot
 * Includes both core events (from qa-bot-core) and Layer 2 events (ACCESS-specific)
 */
export interface AccessQABotAnalyticsEvent {
  type: string;
  sessionId?: string;
  timestamp: number;
  [key: string]: unknown;
}

/**
 * Props for the AccessQABot React component
 * Maintains API compatibility with old @snf/access-qa-bot
 */
export interface AccessQABotProps {
  // Authentication & User Context
  apiKey?: string;              // API key for backend services
  isLoggedIn?: boolean;         // User authentication state
  loginUrl?: string;            // Redirect path for login (default: "/login")
  userEmail?: string;           // Pre-populate user email
  userName?: string;            // Pre-populate user name
  accessId?: string;            // Pre-populate ACCESS ID
  actingUser?: string;          // Acting user identifier forwarded to backend

  // UI Control (Floating Mode)
  open?: boolean;               // Control chat window visibility
  onOpenChange?: (open: boolean) => void; // Callback when window state changes

  // Display Mode
  embedded?: boolean;           // Embedded (always visible) vs floating mode

  // Customization
  welcome?: string;             // Custom welcome message
  ringEffect?: boolean;         // Enable tooltip ring animation
  defaultOpen?: boolean;        // Initial open state

  // Endpoint overrides (default to API_CONFIG constants)
  qaEndpoint?: string;          // Override Q&A API endpoint (qa-bot-proxy in non-agentic mode)
  ratingEndpoint?: string;      // Override UKY RAG rating endpoint
  agentEndpoint?: string;       // Override access-agent base URL (only used when agent is enabled)
  backendId?: string;           // Backend ID sent as `_backend` to qa-bot-proxy (default: 'access')

  // Resource scoping
  scopeSlug?: string;           // Slug of what the bot is scoped to (e.g. 'delta'); drives capabilities + scoped mode
  /** @deprecated use scopeSlug — kept so existing embedders (access-ci-ui) keep working */
  resourceContext?: string;     // RP slug for resource-scoped queries (e.g. 'delta')

  // Header / input / greeting overrides (embedder-supplied)
  headerTitle?: string;         // Full header string, e.g. "Ask about Delta" (falls back to BOT_NAME)
  inputPlaceholder?: string;    // Chat input placeholder (falls back to core default)

  // Callbacks
  onClose?: () => void;         // Callback when chat closes
  
  /**
   * Callback for analytics events.
   * Receives both core events (qa_bot_opened, qa_question_asked, etc.)
   * and Layer 2 events (chatbot_menu_selected, chatbot_ticket_submitted, etc.)
   */
  onAnalyticsEvent?: (event: AccessQABotAnalyticsEvent) => void;
}

/**
 * Ref methods exposed by AccessQABot component
 */
export interface AccessQABotRef {
  addMessage(message: string): void;
  /**
   * Opens the chat and asks a question as the user. Resolves true if the
   * question was sent; false if it was empty, the input is disabled, or a
   * ticket flow is in progress (the text is then left in the input).
   */
  ask(question: string): Promise<boolean>;
}

/**
 * Configuration for standalone qaBot() function
 */
export interface QABotStandaloneConfig extends Omit<AccessQABotProps, 'onClose'> {
  target: HTMLElement;          // REQUIRED: DOM element to mount into
}

/**
 * Controller returned by standalone qaBot() function
 */
export interface QABotController {
  addMessage(message: string): void;
  setBotIsLoggedIn(status: boolean): void;
  openChat(): void;
  closeChat(): void;
  toggleChat(): void;
  /** Opens the chat and asks a question as the user. */
  ask(question: string): Promise<boolean>;
  destroy(): void;
}

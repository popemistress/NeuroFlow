declare module '@paypal/checkout-server-sdk' {
  export namespace core {
    class SandboxEnvironment {
      constructor(clientId: string, clientSecret: string);
    }
    class LiveEnvironment {
      constructor(clientId: string, clientSecret: string);
    }
    class PayPalHttpClient {
      constructor(environment: SandboxEnvironment | LiveEnvironment);
      execute(request: unknown): Promise<{ result: any; statusCode: number }>;
    }
  }

  export namespace orders {
    class OrdersCreateRequest {
      prefer(preference: string): void;
      requestBody(body: unknown): void;
    }
    class OrdersCaptureRequest {
      constructor(orderId: string);
      requestBody(body: unknown): void;
    }
    class OrdersGetRequest {
      constructor(orderId: string);
    }
  }

  export namespace notifications {
    class WebhookVerifySignatureRequest {
      requestBody(body: unknown): void;
    }
  }
}

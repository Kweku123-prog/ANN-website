declare module "@paystack/inline-js" {
  export type PaystackTransactionResponse = {
    id?: number | string;
    reference?: string;
    message?: string;
    status?: string;
  };

  export type PaystackCallbacks = {
    onSuccess?: (response: PaystackTransactionResponse) => void;
    onCancel?: () => void;
    onError?: (error: { message?: string }) => void;
    onLoad?: (response: unknown) => void;
  };

  export default class PaystackPop {
    resumeTransaction(accessCode: string, callbacks?: PaystackCallbacks): unknown;
  }
}

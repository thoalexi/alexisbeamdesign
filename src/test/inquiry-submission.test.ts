import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ insert: vi.fn(), email: vi.fn(), calls: [] as string[] }));
vi.mock("@tanstack/react-start", () => ({ createServerFn: () => ({ inputValidator: (validate: (v: unknown) => unknown) => ({ handler: (fn: (arg: { data: unknown }) => unknown) => ({ data }: { data: unknown }) => fn({ data: validate(data) }) }) }) }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ insert: mocks.insert }) }) }));
vi.mock("@/lib/email-templates/send-email", () => ({ sendTemplateEmail: mocks.email }));
import { submitInquiry } from "@/lib/inquiry.functions";

const input = { name: "Preview visitor", email: "preview@example.com", message: "I would like to improve my website.", startedAt: Date.now() - 5000 };
beforeEach(() => {
  vi.stubEnv("SUPABASE_URL", "https://example.com");
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-public-key");
  mocks.calls.length = 0;
  mocks.insert.mockImplementation(async () => { mocks.calls.push("save"); return { error: null }; });
  mocks.email.mockImplementation(async (template: string) => {
    mocks.calls.push(template === "new-inquiry-alert" ? "alert" : "confirmation");
    return { sent: true };
  });
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("inquiry storage and notification boundary", () => {
  it("saves before sending the owner alert and visitor confirmation", async () => {
    expect(await submitInquiry({ data: input })).toEqual({ ok: true });
    expect(mocks.calls).toEqual(["save", "alert", "confirmation"]);
    expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({ service: "", budget: null, timeline: null, business_name: null }));
    const saved = mocks.insert.mock.calls[0]?.[0] as { id: string };
    expect(saved.id).toEqual(expect.any(String));
    expect(mocks.email).toHaveBeenNthCalledWith(1, "new-inquiry-alert", "alexis@alexisbeamdesign.com", expect.objectContaining({
      replyTo: input.email,
      idempotencyKey: `new-inquiry-alert-${saved.id}`,
    }));
    expect(mocks.email).toHaveBeenNthCalledWith(2, "inquiry-confirmation", input.email, {
      templateData: {
        name: input.name,
        email: input.email,
        service: "",
        websiteUrl: "",
        message: input.message,
      },
      replyTo: "alexis@alexisbeamdesign.com",
      idempotencyKey: `inquiry-confirmation-${saved.id}`,
    });
  });
  it("does not report success or send email when saving fails", async () => {
    mocks.insert.mockResolvedValue({ error: { message: "Simulated failure" } });
    expect((await submitInquiry({ data: input })).ok).toBe(false);
    expect(mocks.email).not.toHaveBeenCalled();
  });
  it("still sends the visitor confirmation if the owner alert fails", async () => {
    mocks.email.mockRejectedValueOnce(new Error("Simulated failure")).mockResolvedValueOnce({ sent: true });
    expect(await submitInquiry({ data: input })).toEqual({ ok: true });
    expect(mocks.insert).toHaveBeenCalledTimes(1);
    expect(mocks.email).toHaveBeenCalledTimes(2);
    expect(mocks.email).toHaveBeenNthCalledWith(2, "inquiry-confirmation", input.email, expect.any(Object));
  });
  it("keeps the saved inquiry successful without retrying a failed confirmation", async () => {
    mocks.email.mockResolvedValueOnce({ sent: true }).mockRejectedValueOnce(new Error("Simulated failure"));
    expect(await submitInquiry({ data: input })).toEqual({ ok: true });
    expect(mocks.insert).toHaveBeenCalledTimes(1);
    expect(mocks.email).toHaveBeenCalledTimes(2);
  });
  it("does not retry a suppressed visitor confirmation", async () => {
    mocks.email.mockResolvedValueOnce({ sent: true }).mockResolvedValueOnce({ sent: false, reason: "recipient_suppressed" });
    expect(await submitInquiry({ data: input })).toEqual({ ok: true });
    expect(mocks.email).toHaveBeenCalledTimes(2);
  });
  it("rejects spam without saving or notifying", async () => {
    expect((await submitInquiry({ data: { ...input, startedAt: Date.now() } })).ok).toBe(false);
    expect(() => submitInquiry({ data: { ...input, website: "spam" } })).toThrow();
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(mocks.email).not.toHaveBeenCalled();
  });
});
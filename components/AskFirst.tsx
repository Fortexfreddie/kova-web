import { AppScreen } from "@/components/AppScreens";

export function AskFirst() {
  return (
    <section className="ask" id="chat" aria-labelledby="ask-title">
      <div className="container">
        <div className="ask__grid">
          <div className="ask__copy">
            <h2 className="display display--lg" id="ask-title">
              Ask before you pay.
            </h2>
            <p className="body-lg">
              Message agents directly, confirm property availability, and inspect
              before making any financial commitments.
            </p>
            <p className="ask__note">
              Chats and inspection times stay in your thread, so everything you
              agreed on is still there when you pay.
            </p>
          </div>

          <div className="ask__stage">
            <div className="ask__device" aria-hidden="true">
              <AppScreen name="chat" variant="phone" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

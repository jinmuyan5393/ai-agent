import type { FormEvent } from "react";

type InputComposerProps = {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel?: string;
};

export function InputComposer({
  onSubmit,
  submitLabel = "Send message",
}: InputComposerProps) {
  return (
    <form
      className="composer-card"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(event);
      }}
    >
      <label className="composer-label" htmlFor="message-input">
        Message
      </label>
      <textarea
        aria-label="Message"
        className="composer-textarea"
        id="message-input"
        name="message"
        placeholder="Describe the issue, upload proof, or record a voice note."
        rows={5}
      />
      <div className="composer-toolbar">
        <button className="ghost-button" type="button">
          Add image
        </button>
        <button className="ghost-button" type="button">
          Add audio
        </button>
        <button className="primary-button" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export type ReceiptPageProps = {
  title: string;
  message: string;
  referenceLabel: string;
  referenceID: string;
  replayNotice: string;
};

function text(node: Element | null | undefined): string {
  return node?.textContent?.trim() ?? "";
}

export function readReceiptPageProps(root: HTMLElement): ReceiptPageProps {
  const heading = root.querySelector("h1");
  const paragraphs = [...root.querySelectorAll(":scope > p")];
  const reference = paragraphs.find((paragraph) => paragraph.querySelector("strong"));
  const message = paragraphs.find((paragraph) => paragraph !== reference && !paragraph.querySelector("strong"));
  const replay = paragraphs.find((paragraph) => paragraph !== message && paragraph !== reference);
  const referenceText = text(reference);
  const referenceID = text(reference?.querySelector("strong"));
  const referenceLabel = referenceText.replace(referenceID, "").replace(/[:：]\s*$/, "").trim();
  return {
    title: text(heading),
    message: text(message),
    referenceLabel: referenceLabel || "Reference",
    referenceID,
    replayNotice: text(replay),
  };
}

export function ReceiptPage(props: ReceiptPageProps) {
  return (
    <>
      <h1>{props.title}</h1>
      {props.message ? <p>{props.message}</p> : null}
      <p>
        {props.referenceLabel}: <strong>{props.referenceID}</strong>
      </p>
      {props.replayNotice ? <p>{props.replayNotice}</p> : null}
    </>
  );
}

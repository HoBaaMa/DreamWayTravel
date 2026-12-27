import { useEffect, useRef, useState, type ReactNode } from "react";
import PackageCard from "../components/PackageCard";
import { CheckIcon } from "../components/ui";
import Action, { Field, primary } from "./Controls";
import Booking from "./Booking";
import DreamyIdentity, { Mark, SymbolIcon } from "./DreamyIdentity";
import {
  answer,
  choices,
  describe,
  edit,
  flow,
  labels,
  parse,
  question,
  start,
  type Conversation,
  type Topic,
} from "./conversation";
import { tripBrief } from "./recommendations";
import { english } from "./english";

function Message({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <Mark small />
      <div className="max-w-lg rounded-2xl rounded-ss-sm bg-paper px-4 py-3 leading-relaxed whitespace-pre-line text-sm">
        {children}
      </div>
    </div>
  );
}
const chip =
  "press inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-sand bg-white px-3 py-2 text-sm font-semibold text-ocean transition-colors hover:border-ocean hover:bg-sky/10 aria-pressed:border-ocean aria-pressed:bg-ocean aria-pressed:text-white";
export default function DreamyChatPanel({
  s,
  set,
  dismiss,
  open,
}: {
  s: Conversation;
  set: (next: Conversation) => void;
  dismiss: () => void;
  open: boolean;
}) {
  const [draft, write] = useState(""),
    [miss, reject] = useState(""),
    [typing, type] = useState(false);
  const [editing, showEdit] = useState(false);
  const log = useRef<HTMLDivElement>(null),
    active = useRef<HTMLDivElement>(null);
  const { current, answers, lang, picks } = s,
    en = lang === "en",
    results = current === "results",
    review = current === "confirm";
  const topic = results || review ? null : current;
  const answered = flow.filter((t) => answers[t] && t !== current);
  const previous = topic ? flow[flow.indexOf(topic) - 1] : flow.at(-1);
  const { recommendations } = results ? tripBrief(answers, lang) : { recommendations: [] };
  function save(next: Conversation, respond = false) {
    set(next);
    if (respond) {
      write("");
      reject("");
      type(true);
      showEdit(false);
    }
  }
  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => type(false), 390);
    return () => clearTimeout(timer);
  }, [typing]);
  useEffect(() => {
    const box = log.current,
      focus = active.current;
    if (!box || !focus || !open) return;
    const offset =
      focus.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    box.scrollTop = Math.min(box.scrollHeight - box.clientHeight, offset - 16);
  }, [current, typing, lang, editing, miss, open]);
  function restart() {
    save({ ...start, lang });
    write("");
    reject("");
    type(false);
    showEdit(false);
  }
  const change = (key: Topic) => save(edit(s, key), true);
  function send() {
    if (!topic || typing || !draft.trim()) return;
    const ids = parse(topic, draft);
    if (!ids.length) {
      reject(draft);
      write("");
      type(true);
      return;
    }
    save(answer(s, topic === "interests" ? [...new Set([...picks, ...ids])] : ids), true);
  }
  const mine =
    "ms-auto block max-w-4/5 rounded-2xl rounded-ee-sm bg-ocean px-4 py-2.5 text-start wrap-anywhere text-white";
  const refine = (
    <Action className={chip} onClick={() => showEdit(!editing)} aria-expanded={editing}>
      {en ? "Edit my preferences" : "عدّل اختياراتي"}
    </Action>
  );
  const summary = (
    <div className="my-4 grid gap-1">
      {flow.map((k) => (
        <Action
          key={k}
          onClick={() => change(k)}
          className="flex min-h-11 flex-wrap items-center justify-between gap-1 rounded-xl border border-sand/70 bg-white px-3 py-2 text-start text-sm hover:border-ocean"
        >
          <strong className="text-ocean">{labels[k][lang]}</strong>
          <span>{describe(k, answers[k] ?? [], lang)}</span>
        </Action>
      ))}
    </div>
  );
  return (
    <>
      <DreamyIdentity
        lang={lang}
        switchLang={() => save({ ...s, lang: en ? "ar" : "en" })}
        restart={restart}
        dismiss={dismiss}
      />
      <div
        ref={log}
        tabIndex={0}
        role="log"
        aria-label={en ? "Conversation" : "المحادثة"}
        className="min-h-0 grow space-y-5 overflow-y-auto px-4 py-5 overscroll-contain"
      >
        {answered.map((k) => (
          <div key={k} className="space-y-3">
            <Message>{question(k, answers, lang)}</Message>
            <Action
              title={en ? "Edit" : "تعديل"}
              className={mine + " hover:bg-ocean-deep"}
              onClick={() => change(k)}
            >
              {describe(k, answers[k]!, lang)}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="ms-3 inline size-4"
              >
                <path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4" />
              </svg>
            </Action>
          </div>
        ))}
        <div ref={active} className="space-y-4">
          {miss && (
            <p className={mine} dir="auto">
              {miss}
            </p>
          )}
          {typing ? (
            <Message>
              <span
                role="status"
                aria-label={en ? "Dreamy is typing" : "دريمي بيكتب"}
                className="flex gap-1 py-2"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-2 rounded-full bg-ocean motion-safe:animate-bounce"
                    style={{ animationDelay: `${i * 100}ms` }}
                  />
                ))}
              </span>
            </Message>
          ) : (
            <div key={current} className="animate-fade space-y-4">
              {topic && (
                <>
                  <Message>
                    {miss &&
                      (en
                        ? "I’m not sure I understood. Could you pick one of the suggestions below?\n\n"
                        : "مش متأكد إني فهمتك صح. ممكن تختار من الاقتراحات دي؟\n\n")}
                    {question(topic, answers, lang)}
                  </Message>
                  <div className="flex flex-wrap gap-2  ">
                    {choices[topic].map((c) => {
                      const selected = picks.includes(c.id);
                      return (
                        <Action
                          key={c.id}
                          aria-pressed={selected}
                          className={chip}
                          onClick={() =>
                            topic === "interests"
                              ? save({
                                  ...s,
                                  picks: selected
                                    ? picks.filter((v) => v !== c.id)
                                    : [...picks, c.id],
                                })
                              : save(answer(s, [c.id]), true)
                          }
                        >
                          {selected ? (
                            <CheckIcon className="size-4" />
                          ) : topic === "intent" ? (
                            <SymbolIcon name={c.id} />
                          ) : null}
                          {c[lang]}
                        </Action>
                      );
                    })}
                  </div>
                  {topic === "interests" && (
                    <Action
                      disabled={!picks.length}
                      className={primary}
                      onClick={() => save(answer(s, picks), true)}
                    >
                      {en ? "Continue" : "كمّل"}
                    </Action>
                  )}
                </>
              )}
              {review && (
                <>
                  <Message>
                    {en ? "Here’s what I have in mind for your trip:" : "خليني أتأكد إني فهمتك صح:"}
                  </Message>
                  {summary}
                  <p>
                    {editing
                      ? en
                        ? "Pick a preference above to change it."
                        : "اختار حاجة من فوق لتعديلها."
                      : en
                        ? "Does that sound right?"
                        : "كده تمام؟"}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Action
                      className={primary}
                      onClick={() => save({ ...s, current: "results" }, true)}
                    >
                      {en ? "Find my trips" : "شوف ترشيحاتي"}
                    </Action>
                    {refine}
                  </div>
                </>
              )}
              {results && (
                <>
                  <Message>
                    {recommendations.length
                      ? en
                        ? "Here are my suggestions based on your preferences. Prices are illustrative, not live quotes."
                        : "لقيتلك رحلات ممكن تناسبك! شوف ترشيحاتي. الأسعار تجريبية مش عروض حجز."
                      : en
                        ? "No close matches this time. Try a different budget, destination or interest."
                        : "ملقيتش رحلة قريبة من اختياراتك. جرّب تغيّر الميزانية أو الوجهة أو الاهتمامات."}
                  </Message>
                  {refine}
                  {editing && summary}
                  <div className="grid items-start gap-5 p-1">
                    {recommendations.map(({ pkg, reasons }) => (
                      <PackageCard
                        key={pkg.slug}
                        pkg={pkg}
                        headingLevel="h2"
                        translation={en ? english(pkg) : undefined}
                        recommendation={reasons}
                        configure={<Booking pkg={pkg} en={en} />}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {topic && (
        <div className="border-t border-sand/60 bg-white px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 rounded-2xl border border-sand bg-paper p-1.5 ps-4 focus-within:border-ocean"
          >
            <Field
              className="min-h-11 min-w-0 flex-1 bg-transparent outline-none focus-visible:outline-none"
              value={draft}
              maxLength={300}
              onChange={(e) => write(e.target.value)}
              aria-label={en ? "Message Dreamy" : "رسالة لدريمي"}
              placeholder={en ? "Type your answer…" : "اكتب ردّك هنا…"}
            />
            <Action
              type="submit"
              aria-label={en ? "Send" : "إرسال"}
              disabled={!draft.trim() || typing}
              className="grid size-11 place-items-center rounded-xl bg-ocean text-white disabled:opacity-70"
            >
              <SymbolIcon name="send" />
            </Action>
          </form>
          <div className="mt-1 flex min-h-10 items-center justify-between gap-3 text-xs text-charcoal/70">
            <span>
              {en
                ? "Guided chat · Try a suggestion or a short answer."
                : "محادثة إرشادية · اختار اقتراح أو اكتب إجابة قصيرة."}
            </span>
            {previous && (
              <Action disabled={typing} onClick={() => change(previous)}>
                {en ? "Back" : "رجوع"}
              </Action>
            )}
          </div>
        </div>
      )}
    </>
  );
}

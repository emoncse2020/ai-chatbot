import { useForm } from "react-hook-form";
import { Button } from "./button";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { FaArrowUp } from "react-icons/fa";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type FormData = {
  prompt: string;
};

type ChatResponse = {
  message: string;
};

type Message = {
  content: string;
  role: "user" | "bot";
};

const initialMessages: Message[] = [
  {
    content: "Hey 👋 I’m exploring this new AI chat interface. Can you tell me what it can do?",
    role: "user",
  },
  {
    content: "Absolutely! Ask me anything about the app, workflow, or how to connect it to your backend. I’m here to help.",
    role: "bot",
  },
];

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const conversationId = useRef(crypto.randomUUID());
  const { register, handleSubmit, reset, formState } = useForm<FormData>();

  useEffect(() => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  const onSubmit = async ({ prompt }: FormData) => {
    setMessages((prev) => [...prev, { content: prompt, role: "user" }]);
    setIsBotTyping(true);
    reset();
    const { data } = await axios.post<ChatResponse>("/api/chat", {
      prompt,
      conversationId: conversationId.current,
    });
    setMessages((prev) => [...prev, { content: data.message, role: "bot" }]);
    setIsBotTyping(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 px-4 pb-4">
      <div className="mx-auto w-full max-w-3xl h-[75vh] overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/90 shadow-2xl backdrop-blur-xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200/70 px-6 py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                AI chat
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                Your virtual assistant
              </h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-2 text-sm text-slate-700 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Online
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="flex h-full flex-col gap-3 overflow-y-auto px-6 py-6">
              {messages.map((message, index) => (
                <p
                  key={index}
                  className={`max-w-[80%] px-4 py-3 rounded-3xl text-sm leading-6 shadow-sm ${
                    message.role === "user"
                      ? "self-end bg-sky-600 text-white"
                      : "self-start bg-slate-100 text-slate-900"
                  }`}
                >
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </p>
              ))}
              {isBotTyping && (
                <div className="flex self-start gap-2 rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700 shadow-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500 animate-pulse" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500 animate-pulse [animation-delay:0.2s]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500 animate-pulse [animation-delay:0.4s]" />
                </div>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            onKeyDown={onKeyDown}
            ref={formRef}
            className="sticky bottom-0 z-10 border-t border-slate-200/80 bg-white/95 px-6 py-4 backdrop-blur-sm"
          >
            <textarea
              {...register("prompt", {
                required: true,
                validate: (data) => data.trim().length > 0,
              })}
              rows={3}
              className="w-full rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100 resize-none"
              placeholder="Ask anything..."
              maxLength={1000}
            />
            <div className="mt-3 flex justify-end">
              <Button
                type="submit"
                variant="secondary"
                size="icon"
                disabled={!formState.isValid}
                className="rounded-full bg-slate-950 text-white shadow-lg hover:bg-slate-800"
              >
                <FaArrowUp />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;

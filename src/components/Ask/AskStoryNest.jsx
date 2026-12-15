import { HiOutlineSparkles } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import AskInput from "./AskInput";
import AnswerCard from "./AnswerCard";
import AskSkeleton from "./AskSkeleton";
import AskMessage from "./AskMessage";
import { useRef, useState } from "react";
import { useRequestHandler } from "../../hooks/requestHandler";

export default function AskStoryNest() {
  const { requestHandler } = useRequestHandler();
  const requestId = useRef(0);
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const submit = async () => {
    const q = question.trim();
    if (status === "loading" || q.length < 3) return;

    const id = ++requestId.current;
    setStatus("loading");

    try {
      const params = {
        question: q,
      };

      const response = await requestHandler("/blogs/ask", "POST", params);
      const result = await response.json();

      if (id !== requestId.current) return; // outdated response, ignore

      if (result?.data?.answer) {
        setResult(result.data);
        setStatus("success");
      } else {
        setResult(null);
        setStatus("empty");
      }
    } catch (err) {
      console.error(err);
      if (id !== requestId.current) return;
      setStatus("error");
    }
  };

  // Retry just submits the same question again
  const retry = () => submit();

  const close = () => {
    requestId.current++; // cancels interest in any request still running
    setStatus("idle");
    setResult(null);
    setQuestion("");
  };

  return (
    <section className="bg-11 rounded-2xl padding-14 margin66">
      <div className="flex items-center justify-between">
        <div className="flex items-center custom-gap-3 color1">
          <HiOutlineSparkles size={20} className="text-blue-700" />
          <h2 className="font-10 font-semibold">Ask StoryNest</h2>
        </div>

        {status !== "idle" && (
          <button type="button" onClick={close} aria-label="Close answer" className="color-4 cursor-pointer">
            <IoClose size={20} />
          </button>
        )}
      </div>

      {status === "idle" && <p className="text-sm color-4 padding94">Get answers from blogs on StoryNest</p>}

      <div className="margin-37">
        <AskInput question={question} setQuestion={setQuestion} onSubmit={submit} disabled={status === "loading"} />
      </div>

      {status === "loading" && <AskSkeleton />}
      {status === "success" && <AnswerCard result={result} />}
      {status === "empty" && <AskMessage type="empty" />}
      {status === "error" && <AskMessage type="error" onRetry={retry} />}
    </section>
  );
}

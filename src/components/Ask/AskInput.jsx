export default function AskInput({ question, setQuestion, onSubmit, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const canSubmit = question.trim().length >= 3 && !disabled;

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask anything across StoryNest blogs..." className="flex-1 rounded-full border ask-border custom-bg-8 color1 px-5 py-3 text-sm outline-none" />
      <button type="submit" disabled={!canSubmit} className="rounded-full bg-gradient-to-br from-[#2F5BEA] to-[#6D3BEB] color-2 px-6 py-3 text-sm font-medium cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed">
        Ask
      </button>
    </form>
  );
}

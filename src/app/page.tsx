import { Hero } from "@/components/hero";
import { StepCard } from "@/components/step-card";
import { PromptBlock } from "@/components/prompt-block";
import { ToolCard } from "@/components/tool-card";
import { Callout } from "@/components/callout";
import { PatternGallery } from "@/components/pattern-gallery";
import { CtaSection } from "@/components/cta-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      <main className="max-w-[760px] mx-auto px-6 pb-24">
        {/* Intro */}
        <div className="bg-navy-light border border-navy-mid rounded-2xl p-6 sm:p-8 mb-14">
          <p className="text-gray-light mb-4">
            Most people think building an AI agent requires a CS degree and
            months of work. It doesn&apos;t.
          </p>
          <p className="text-gray-light mb-4">
            An AI agent is just three things: a{" "}
            <strong className="text-green">role</strong> (what it does),{" "}
            <strong className="text-green">tools</strong> (what it connects to),
            and a <strong className="text-green">workflow</strong> (the steps it
            follows). You define those in plain English. The platform handles the
            rest.
          </p>
          <p className="text-gray-light m-0">
            By the end of this tutorial, you&apos;ll have a working personal
            research assistant. Then I&apos;ll show you how to adapt the same
            pattern for email triage, meeting prep, content research, and more.
          </p>
        </div>

        {/* Step 1 */}
        <StepCard number={1} title="Pick Your No-Code Tool">
          <p className="text-gray-light mb-4">
            You need a platform that lets you build agent workflows visually.
            Here are the best free options:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            <ToolCard
              name="CrewAI"
              tag="Best for beginners"
              description="Visual drag-and-drop agent builder. Multi-agent teams out of the box. Free tier is generous."
            />
            <ToolCard
              name="n8n"
              tag="Most flexible"
              description="Open source, self-hosted option. 400+ integrations. Full control over your data and workflows."
            />
            <ToolCard
              name="Make.com"
              tag="Easiest UI"
              description="Drag-and-drop automation with AI modules. Great for connecting SaaS tools together."
            />
            <ToolCard
              name="Claude Code"
              tag="Power users"
              description="For agents that write code, manage files, and use MCP tools. Free with Anthropic API."
            />
          </div>

          <Callout variant="tip" title="Which one should you pick?">
            If this is your first agent, start with CrewAI for the gentlest
            learning curve. If you want maximum control and don&apos;t mind
            self-hosting, go with n8n. If you already automate with
            Zapier/Make, stay in Make.com.
          </Callout>
        </StepCard>

        {/* Step 2 */}
        <StepCard number={2} title="Define the Agent's Role">
          <p className="text-gray-light mb-4">
            This is the most important step. A vague role produces vague
            results. A specific role produces laser-focused output.
          </p>

          <Callout variant="avoid" title="Bad role definition">
            &quot;Help me with stuff&quot; or &quot;Be my assistant&quot;. Too
            vague. The agent won&apos;t know what to prioritize.
          </Callout>

          <PromptBlock label="Good role definition">
{`You are a research assistant that finds, summarizes, and
compares articles on any topic I give you.

Your output is always a structured 1-page summary with:
- Key findings from each source
- Where the sources agree and disagree
- A "bottom line" recommendation

You write for a busy professional who needs to make
decisions quickly.`}
          </PromptBlock>

          <p className="text-gray-light mb-3">
            Notice how specific this is. The agent knows:
          </p>
          <ul className="space-y-2 text-gray-light">
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              What it does (research, summarize, compare)
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              What format to use (structured 1-page summary)
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              What sections to include (findings, agreement, recommendation)
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              Who it writes for (busy professional)
            </li>
          </ul>

          <Callout variant="tip" title='The "explain it to a new hire" test'>
            If you couldn&apos;t hand your role definition to a new employee and
            have them understand exactly what to do, it&apos;s not specific
            enough. Rewrite it until you can.
          </Callout>
        </StepCard>

        {/* Step 3 */}
        <StepCard number={3} title="Connect the Tools It Needs">
          <p className="text-gray-light mb-4">
            An agent without tools is just a chatbot. Tools are what make it{" "}
            <em>do</em> things in the real world.
          </p>
          <p className="text-gray-light mb-4">
            For our research assistant, we need three tools:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            <ToolCard
              name="Web Search"
              description="So the agent can find articles, papers, and data online. Most platforms include this built-in."
            />
            <ToolCard
              name="Google Docs"
              description="So the agent can write the summary somewhere you can access, edit, and share it."
            />
            <ToolCard
              name="Email (Gmail / Outlook)"
              description="So the agent can send you the finished summary without you having to check."
            />
          </div>

          <p className="text-gray-light mb-3">
            In most no-code platforms, connecting a tool is just:
          </p>
          <ol className="list-none space-y-3 my-5">
            {[
              'Click "Add Tool" or "Add Integration"',
              'Search for the app (e.g., "Gmail")',
              "Authorize with your account (OAuth, one click)",
              "Done. The agent can now use that tool.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-light">
                <span className="w-7 h-7 min-w-7 bg-green-glow text-green font-bold text-xs rounded-lg flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <Callout variant="tip" title="What is MCP?">
            Model Context Protocol is an open standard that lets AI agents
            connect to tools with a universal plug-and-play interface. Think of
            it like USB for AI. Any MCP-compatible tool works with any
            MCP-compatible agent. No custom code needed.
          </Callout>
        </StepCard>

        {/* Step 4 */}
        <StepCard number={4} title="Write the Workflow">
          <p className="text-gray-light mb-4">
            The workflow is the step-by-step recipe the agent follows every time
            you trigger it. Write it as simple instructions, like you&apos;re
            explaining to a capable intern:
          </p>

          <PromptBlock label="Research agent workflow">
{`When I give you a topic:

1. Search the web for 10 recent articles on that topic
   (prioritize reputable sources: major publications,
   research papers, industry reports)

2. Read each article and extract:
   - The main argument or finding
   - Supporting data or evidence
   - Any limitations or caveats

3. Compare the sources:
   - Where do they agree?
   - Where do they disagree?
   - Which viewpoints have the strongest evidence?

4. Write a 1-page summary with these sections:
   - Executive Summary (3 sentences max)
   - Key Findings (bullet points)
   - Points of Agreement
   - Points of Disagreement
   - Bottom Line Recommendation

5. Save the summary to Google Docs with the title:
   "Research: [Topic] - [Today's Date]"

6. Email me the summary with subject line:
   "Research Complete: [Topic]"`}
          </PromptBlock>

          <Callout variant="tip" title="Why numbered steps matter">
            Numbered steps force sequential execution. Without them, the agent
            might try to write the summary before it&apos;s done reading all
            articles. Order matters.
          </Callout>
        </StepCard>

        {/* Step 5 */}
        <StepCard number={5} title="Test With a Real Task">
          <p className="text-gray-light mb-4">
            Don&apos;t test with toy examples. Give it a real task you actually
            need done:
          </p>

          <PromptBlock label="Test prompt">
{`Research the latest AI agent frameworks for businesses.
Compare CrewAI, LangGraph, AutoGen, and Claude Code.
Focus on ease of use, cost, and production readiness.
Email me the comparison.`}
          </PromptBlock>

          <p className="text-gray-light mb-3">
            Then watch it work. Most platforms let you see each step execute in
            real time. Pay attention to:
          </p>
          <ul className="space-y-2 text-gray-light">
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              Did it find relevant, high-quality sources?
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              Is the summary well-structured and useful?
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              Did it follow the format you specified?
            </li>
            <li className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-4 before:h-4 before:border-2 before:border-green before:rounded">
              Did the email arrive with the right content?
            </li>
          </ul>
        </StepCard>

        {/* Step 6 */}
        <StepCard number={6} title="Iterate Until It's Great">
          <p className="text-gray-light mb-4">
            The first run is never perfect. That&apos;s expected. Here&apos;s
            how to debug common issues:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            <ToolCard
              name="Sources are low quality?"
              description='Add to the workflow: "Only use sources from the last 12 months" or "Exclude blog posts, prefer research papers."'
            />
            <ToolCard
              name="Summary too long?"
              description='Add constraints: "Maximum 500 words" or "Bullet points only, no paragraphs."'
            />
            <ToolCard
              name="Wrong format?"
              description='Add an example output to the workflow. Show the agent exactly what "good" looks like.'
            />
            <ToolCard
              name="Missing context?"
              description={`Add background to the role: "I'm a product manager at a B2B SaaS company" so it knows your perspective.`}
            />
          </div>

          <Callout variant="tip" title="The 3-iteration rule">
            Most agents get really good after 3 rounds of testing and tweaking.
            Don&apos;t give up after the first run. That&apos;s just your
            baseline. The magic is in the iteration.
          </Callout>
        </StepCard>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-navy-mid to-transparent my-16" />

        {/* What You Just Built */}
        <StepCard number={0} title="What You Just Built" isComplete>
          <p className="text-lg text-white font-semibold mb-4">
            A personal research assistant that works 24/7, costs near zero, and
            gets better every time you refine it.
          </p>
          <p className="text-gray-light mb-4">
            But here&apos;s the real insight: the{" "}
            <strong className="text-green">Role + Tools + Workflow</strong>{" "}
            pattern isn&apos;t just for research. It works for any repeatable
            knowledge task:
          </p>

          <PatternGallery />

          <p className="text-gray-light mb-3">Same pattern every time:</p>
          <ol className="list-none space-y-3 my-5">
            {[
              "Role: Who is this agent? What does it do?",
              "Tools: What apps does it need access to?",
              "Workflow: What are the exact steps?",
              "Test: Give it a real task.",
              "Iterate: Refine until it's great.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-light">
                <span className="w-7 h-7 min-w-7 bg-green-glow text-green font-bold text-xs rounded-lg flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </StepCard>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-navy-mid to-transparent my-16" />

        {/* Quick Reference */}
        <div className="mb-14">
          <h2 className="text-2xl font-bold mb-5">Quick Reference Card</h2>
          <div className="bg-gradient-to-br from-navy-light to-navy border border-navy-mid rounded-2xl p-6 sm:p-8">
            <p className="text-gray text-xs uppercase tracking-widest mb-4">
              Save this for your next agent build
            </p>
            <PromptBlock label="Agent Blueprint Template">
{`ROLE:
You are a [specific job title] that [action verbs].
Your output is always [format].
You write for [audience].

TOOLS:
- [Tool 1] for [purpose]
- [Tool 2] for [purpose]
- [Tool 3] for [purpose]

WORKFLOW:
1. [First step with specific details]
2. [Second step with criteria]
3. [Third step with format requirements]
4. [Output step with destination]
5. [Delivery step with notification]

CONSTRAINTS:
- [Quality rule]
- [Format rule]
- [Scope rule]`}
            </PromptBlock>
          </div>
        </div>

        {/* CTA */}
        <CtaSection />

        {/* Footer */}
        <footer className="text-center py-12 text-gray text-sm">
          Built with care. Share freely. Go build something that works for you.
        </footer>
      </main>
    </div>
  );
}

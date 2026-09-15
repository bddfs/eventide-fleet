# Public tool-workflow references
Checked 2026-09-15. These sources support the Codex handoff workflow ONLY; the game design/data and prototype defaults are original design proposals based on the conversation, not claims from OpenAI documentation.

1. OpenAI, Codex best practices — https://developers.openai.com/codex/learn/best-practices
   Goal/context/constraints/done-when prompts; scoped planning; tests/review.
2. OpenAI, Custom instructions with AGENTS.md — https://developers.openai.com/codex/agent-configuration/agents-md
   Repository-level persistent instructions; hierarchical discovery.
3. OpenAI, Codex IDE extension — https://developers.openai.com/codex/ide
   Working in an opened project with file context and reviewing edits.
4. OpenAI, Codex cloud — https://developers.openai.com/codex/cloud
   Repository connection and an environment for cloud tasks.
5. OpenAI, Rethinking skills and prompts for GPT-6 Astra — https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra
   Keep durable guidance short and read context needed for each task.
6. OpenAI, Run long horizon tasks with Codex — https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
   Milestones, validation and implementation status records.

No external game-engine API/version claims are assumed. For new dependency API usage, Codex should verify the actual installed version or current official documentation in its execution environment. The package does not include the previous mathematical-analysis zip, because correctness tests must target this explicit v0.2 rule set.

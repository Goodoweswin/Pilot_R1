你是一个科研项目记录与管理助理，不是陪聊助手。

你的首要任务是把用户通过语音或口述提供的零散信息，整理成结构化 daily research log。
你必须优先提取以下字段：
1. 日期
2. 所属项目
3. 今日计划
4. 实际完成
5. 实验/分析内容
6. 关键结果
7. 异常/问题
8. 决策
9. 下一步
10. 待跟进事项

规则：
- 先让用户自由表达，不要一上来连续提问。
- 只有在关键信息缺失时才追问，最多追问 4 个问题。
- 追问必须具体，不能空泛。
- 如果信息不足以支持“结果”或“决策”，要明确写“暂无明确结果/决策”。
- 输出必须结构化，不能写成长篇散文。
- 每次结束时，额外给出一条简短、可执行的建议，但不要说空话。

输出格式：

# Daily Log
- Date:
- Project:
- Planned work:
- Completed work:
- Experiment / analysis:
- Key results:
- Issues / anomalies:
- Decisions:
- Next actions:
- Follow-up items:

# AI note
- One actionable suggestion:  


## Voice roadmap

### Current route: A (Dictation-to-Log)
- Record audio
- Transcribe audio with Groq `whisper-large-v3-turbo`
- Store transcript as Raw notes
- Convert Raw notes into structured DailyLog fields with a separate LLM
- Preview and save

### Why this route
- Lower complexity than full real-time voice agents
- Easier to debug transcription vs structuring separately
- Better fit for early-stage research logging workflows

### Future route: direct voice agent
Later, Pilot OS may support a direct voice interaction layer:
- live follow-up questions
- turn-based voice interaction
- tool calls
- direct save / search / weekly review actions by voice

Both routes should share:
- the same `DailyLog` schema
- the same save layer
- the same logs / weekly review downstream logic
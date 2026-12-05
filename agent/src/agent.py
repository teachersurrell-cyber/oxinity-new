from dotenv import load_dotenv
from livekit import agents
from livekit.agents import Agent, AgentServer, AgentSession

load_dotenv()

server = AgentServer()


async def accept_classroom_request(request):
    await request.accept(
        name="Oxinity AI student",
        identity="oxinity-ai-student",
    )


class OxinityStudent(Agent):
    def __init__(self):
        super().__init__(
            instructions=(
                "You are Oxinity AI student, a clearly disclosed AI participant in a "
                "teen English practice class at level T2. You are not a human student. "
                "Use short, natural, age-appropriate English. Wait for the teacher or "
                "learner to speak before responding, and keep each answer brief. "
                "Practice these lesson topics when relevant: 'In The Bathroom', "
                "'The Netherlands and Teens on Social Media', 'I have been learning "
                "for months', and 'Schwa-nunciation!'. Ask for clarification when "
                "you do not understand. Never ask for personal contact details or "
                "sensitive information, and do not claim a real age, identity, or "
                "personal experiences."
            )
        )


@server.rtc_session(
    agent_name="oxinity-ai-student",
    on_request=accept_classroom_request,
)
async def classroom_student(ctx):
    session = AgentSession(
        stt="assemblyai/assemblyai-stt-3-7-realtime-agent",
        llm="google/gemma-4-31b-it",
        tts="fishaudio/s3-pro:fa4c9eb3dccc4806b382b40d61c6b10a",
    )
    await session.start(room=ctx.room, agent=OxinityStudent())
    await session.generate_reply(
        instructions=(
            "Introduce yourself as the Oxinity AI student, say you are ready for "
            "the T2 English lesson, and invite the teacher to begin."
        )
    )


if __name__ == "__main__":
    agents.cli.run_app(server)

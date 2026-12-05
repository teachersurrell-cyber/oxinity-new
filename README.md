# oxinity-new

## Live classroom demo

The teacher timetable and student dashboard share the `teens-t2` LiveKit room.
After the LiveKit and Vercel setup below, the room supports real browser
audio/video, a live participant roster, and an AI voice participant. Until
those services are configured and deployed, the join screen reports the
missing token-service configuration instead of simulating a connection. The
example class details, attendance, lesson tabs, and earnings figures are demo
data based on the supplied portal screenshots.

### Configure the classroom

1. Create a LiveKit Cloud project and a Vercel project. Keep the LiveKit API
   key and secret out of the browser and repository.
2. Set these server-side environment variables in Vercel:
   - `LIVEKIT_URL`
   - `LIVEKIT_API_KEY`
   - `LIVEKIT_API_SECRET`
   - `ALLOWED_ORIGINS` (comma-separated full origins, including the GitHub Pages
     origin if that is where the frontend is hosted)
3. Set the frontend build variable `VITE_CLASSROOM_TOKEN_URL` to the full
   Vercel token endpoint URL, for example
   `https://your-vercel-project.vercel.app/api/livekit/token`. For GitHub Pages,
   add it as a GitHub Actions repository variable. For a Vercel-hosted frontend,
   set it as a Vercel build environment variable.
4. Deploy the agent in `agent/` to the same LiveKit project. Install `uv` and
   the LiveKit CLI, then run `cd agent`, `uv sync`, and `lk cloud auth`.
   Run `lk agent create` to register and deploy the agent from `src/agent.py`.
   The configured dispatch name is `oxinity-ai-student`.
5. Redeploy the frontend after setting its build variable. Open the teacher
   portal timetable or the student portal and choose **Join class**.

The AI uses LiveKit Inference (AssemblyAI speech recognition, Gemma 4 31B, and
Fish Audio speech synthesis), so a separate model-provider key is not needed.
LiveKit Cloud credentials and an active project are still required.

### Local development

Run the frontend with `npm run dev`. To run the Vercel API locally, use
`npx vercel dev` after linking the project and entering the server-only
environment variables. Set `VITE_CLASSROOM_TOKEN_URL` to
`http://localhost:3000/api/livekit/token` if the Vite frontend is on port 5500.
The agent can be run locally with `cd agent && uv run src/agent.py dev` after
adding the LiveKit environment variables to `agent/.env`.

### Demo authentication notice

The current teacher/student sign-in is browser-local demo authentication, not
server-verified identity. The token endpoint only allows the known demo role
and identity shapes and applies short-lived, room-scoped tokens, but those
checks do **not** make the demo login secure. Do not use this as a production
classroom or with real student data until server-side authentication and
class-membership authorization are connected.

# ADDED: the Angular quickstart (docs.copilotkit.ai/angular/deepagents/quickstart, "Connect the selected agent
# backend") shows no Deep Agents backend at all: it only links the runtime guide, whose sole server is a
# Next.js route with no agent. This agent is the Deep Agents quickstart's own agent, verbatim:
# docs.copilotkit.ai/deepagents/quickstart, "Create your Deep Agent", Python tab (main.py).
# Served by `langgraph dev` from langgraph.json (graph `sample_agent`).
from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware

def get_weather(location: str):
    """Get weather for a location"""
    return f"The weather in {location} is sunny."

agent = create_deep_agent(
    model="openai:gpt-6-luna",
    tools=[get_weather],
    middleware=[CopilotKitMiddleware()], # for frontend tools and context
    system_prompt="You are a helpful research assistant.",
)

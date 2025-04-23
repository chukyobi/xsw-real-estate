"use client"
import { MultiStepAgentRegister } from "@/components/auth/multi-step-agent-register"

export default function AgentRegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/10">
      <MultiStepAgentRegister />
    </div>
  )
}

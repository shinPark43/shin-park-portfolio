export interface ChatMessage {
  role: "assistant" | "user";
  content: string;
  delay: number; // ms before this message appears (after previous)
}

export const chatMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "I've analyzed the knowledge graph for your request. How can I help you explore cybersecurity threats or mitigation strategies today?",
    delay: 1200,
  },
  {
    role: "user",
    content:
      "What are the most effective ways to mitigate credential dumping in enterprise environments?",
    delay: 2000,
  },
  {
    role: "assistant",
    content:
      "Based on the knowledge graph, the top mitigation strategies include: implementing LSA protection, enabling Credential Guard, restricting debug privileges, and deploying network segmentation to limit lateral movement.",
    delay: 2500,
  },
];

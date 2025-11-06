import type {
  DigistoreInsights,
  AggregatedCustomer,
  ProductPerformance,
  AffiliatePerformance
} from "@/lib/digistore";
import type { AgentResponse } from "@/lib/agent";

export type AnalyzeResponse = {
  insights: DigistoreInsights;
  agent: AgentResponse;
  timestamp: string;
};

export type { DigistoreInsights, AggregatedCustomer, ProductPerformance, AffiliatePerformance, AgentResponse };

import { compulsoryComponents, pricingRules } from "../data/mockData";
import { simulateRequest } from "./apiClient";

export async function getPricingRules() {
  return simulateRequest(pricingRules);
}

export async function getCompulsoryComponents() {
  return simulateRequest(compulsoryComponents);
}
